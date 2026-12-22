'use server'

import { getEnv } from '@/lib/env'
import { db } from '@/db/index'
import { carts, cartItems, productVariants, orders, orderItems } from '@/db/schema'
import { eq, and } from 'drizzle-orm'
import { cookies } from 'next/headers'
import Stripe from 'stripe'

const stripe = new Stripe(getEnv().STRIPE_SECRET_KEY, {
  apiVersion: '2024-06-20',
})

export async function createCheckoutSession() {
  getEnv()

  const cookieStore = await cookies()
  const sessionId = cookieStore.get('cairn_cart_id')?.value

  if (!sessionId) {
    return { success: false, error: 'No active cart' }
  }

  const [cart] = await db.select().from(carts).where(eq(carts.sessionId, sessionId)).limit(1)

  if (!cart) {
    return { success: false, error: 'Cart not found' }
  }

  const items = await db
    .select({
      variantId: productVariants.id,
      quantity: cartItems.quantity,
      sku: productVariants.sku,
      name: productVariants.name,
      priceCents: productVariants.priceCents,
      availableStock: productVariants.availableStock,
      weightGrams: productVariants.weightGrams,
    })
    .from(cartItems)
    .innerJoin(productVariants, eq(cartItems.variantId, productVariants.id))
    .where(eq(cartItems.cartId, cart.id))

  if (items.length === 0) {
    return { success: false, error: 'Cart is empty' }
  }

  const result = await db.transaction(async (tx) => {
    for (const item of items) {
      const [variant] = await tx
        .select({ availableStock: productVariants.availableStock })
        .from(productVariants)
        .where(eq(productVariants.id, item.variantId))
        .for('update')

      if (variant.availableStock < item.quantity) {
        throw new Error(`Insufficient stock for ${item.name}. Only ${variant.availableStock} available.`)
      }

      await tx
        .update(productVariants)
        .set({ availableStock: variant.availableStock - item.quantity })
        .where(eq(productVariants.id, item.variantId))
    }

    const subtotalCents = items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0)
    const shippingCents = subtotalCents >= 10000 ? 0 : 999
    const taxCents = Math.round(subtotalCents * 0.08)
    const totalCents = subtotalCents + shippingCents + taxCents

    const [order] = await tx.insert(orders).values({
      sessionId,
      status: 'PENDING',
      subtotalCents,
      shippingCents,
      taxCents,
      totalCents,
      reservationExpiresAt: new Date(Date.now() + 15 * 60 * 1000),
    }).returning({ id: orders.id })

    await tx.insert(orderItems).values(
      items.map(item => ({
        orderId: order.id,
        variantId: item.variantId,
        quantity: item.quantity,
        priceCentsAtPurchase: item.priceCents,
        variantName: item.name,
        variantSku: item.sku,
      }))
    )

    return { orderId: order.id, items, subtotalCents, shippingCents, taxCents, totalCents }
  })

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = result.items.map(item => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.name,
        metadata: { sku: item.sku },
      },
      unit_amount: item.priceCents,
    },
    quantity: item.quantity,
  }))

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: lineItems,
    mode: 'payment',
    success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/cart`,
    metadata: {
      order_id: result.orderId.toString(),
    },
    shipping_address_collection: {
      allowed_countries: ['US', 'CA'],
    },
  })

  await db.update(orders)
    .set({ stripeSessionId: session.id })
    .where(eq(orders.id, result.orderId))

  return { success: true, url: session.url }
}