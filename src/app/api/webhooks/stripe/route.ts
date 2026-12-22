import { headers } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { getEnv } from '@/lib/env'
import { db } from '@/db/index'
import { orders, orderItems, productVariants, processedWebhooks, carts, cartItems } from '@/db/schema'
import { eq, and, inArray } from 'drizzle-orm'

const stripe = new Stripe(getEnv().STRIPE_SECRET_KEY, {
  apiVersion: '2024-06-20',
})

export async function POST(request: NextRequest) {
  const body = await request.text()
  const headersList = await headers()
  const signature = headersList.get('stripe-signature')

  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      getEnv().STRIPE_WEBHOOK_SECRET
    )
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Webhook signature verification failed' }, { status: 400 })
  }

  const existingWebhook = await db
    .select()
    .from(processedWebhooks)
    .where(eq(processedWebhooks.stripeEventId, event.id))
    .limit(1)

  if (existingWebhook.length > 0) {
    return NextResponse.json({ received: true, duplicate: true })
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        const orderId = session.metadata?.order_id

        if (!orderId) {
          console.error('No order_id in session metadata')
          break
        }

        await db.transaction(async (tx) => {
          await tx.insert(processedWebhooks).values({
            stripeEventId: event.id,
            eventType: 'checkout.session.completed',
          })

          await tx.update(orders)
            .set({
              status: 'PAID',
              reservationExpiresAt: null,
              updatedAt: new Date(),
            })
            .where(eq(orders.id, parseInt(orderId)))

          const order = await tx.select({ sessionId: orders.sessionId })
            .from(orders)
            .where(eq(orders.id, parseInt(orderId)))
            .limit(1)

          if (order[0]?.sessionId) {
            const [cart] = await tx.select({ id: carts.id })
              .from(carts)
              .where(eq(carts.sessionId, order[0].sessionId))
              .limit(1)

            if (cart) {
              await tx.delete(cartItems).where(eq(cartItems.cartId, cart.id))
            }
          }
        })
        break
      }

      case 'checkout.session.expired': {
        const session = event.data.object as Stripe.Checkout.Session
        const orderId = session.metadata?.order_id

        if (!orderId) {
          console.error('No order_id in session metadata')
          break
        }

        await db.transaction(async (tx) => {
          await tx.insert(processedWebhooks).values({
            stripeEventId: event.id,
            eventType: 'checkout.session.expired',
          })

          const order = await tx.select({ id: orders.id })
            .from(orders)
            .where(eq(orders.id, parseInt(orderId)))
            .limit(1)

          if (order.length > 0) {
            await tx.update(orders)
              .set({ status: 'CANCELLED', updatedAt: new Date() })
              .where(eq(orders.id, parseInt(orderId)))

            const items = await tx.select({
              variantId: orderItems.variantId,
              quantity: orderItems.quantity,
            })
              .from(orderItems)
              .where(eq(orderItems.orderId, parseInt(orderId)))

            for (const item of items) {
              const [variant] = await tx
                .select({ availableStock: productVariants.availableStock })
                .from(productVariants)
                .where(eq(productVariants.id, item.variantId))
                .for('update')

              await tx.update(productVariants)
                .set({ availableStock: variant.availableStock + item.quantity })
                .where(eq(productVariants.id, item.variantId))
            }
          }
        })
        break
      }

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook handler error:', error)
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 })
  }
}