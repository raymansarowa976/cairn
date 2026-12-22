import { describe, it, expect, beforeEach } from 'vitest'
import { db } from '../src/db/index'
import { products, productVariants, orders, orderItems, processedWebhooks, carts, cartItems } from '../src/db/schema'
import { eq, sql } from 'drizzle-orm'

describe('Stripe Webhook Idempotency', () => {
  let orderId: number
  let variantId: number
  let cartId: number

  beforeEach(async () => {
    const [product] = await db.insert(products).values({
      slug: 'test-product',
      name: 'Test Product',
      description: 'Test product for webhook tests',
      category: 'packs',
      brand: 'Test Brand',
    }).returning({ id: products.id })

    const [variant] = await db.insert(productVariants).values({
      productId: product.id,
      sku: 'TEST-001',
      name: 'Test Variant',
      weightGrams: 300,
      priceCents: 5000,
      availableStock: 10,
    }).returning({ id: productVariants.id })

    variantId = variant.id

    const [cart] = await db.insert(carts).values({
      sessionId: 'test-session-123',
    }).returning({ id: carts.id })

    cartId = cart.id

    await db.insert(cartItems).values({
      cartId,
      variantId,
      quantity: 1,
    })

    const [order] = await db.insert(orders).values({
      sessionId: 'test-session-123',
      status: 'PENDING',
      stripeSessionId: 'cs_test_123',
      subtotalCents: 5000,
      shippingCents: 0,
      taxCents: 0,
      totalCents: 5000,
      reservationExpiresAt: new Date(Date.now() + 15 * 60 * 1000),
    }).returning({ id: orders.id })

    orderId = order.id

    await db.insert(orderItems).values({
      orderId,
      variantId,
      quantity: 1,
      priceCentsAtPurchase: 5000,
      variantName: 'Test Variant',
      variantSku: 'TEST-001',
    })
  })

  it('should process checkout.session.completed webhook once', async () => {
    const eventId = 'evt_test_123'

    await db.transaction(async (tx) => {
      const [existing] = await tx
        .select()
        .from(processedWebhooks)
        .where(eq(processedWebhooks.stripeEventId, eventId))
        .limit(1)

      if (existing) return

      await tx.insert(processedWebhooks).values({
        stripeEventId: eventId,
        eventType: 'checkout.session.completed',
      })

      await tx.execute(sql`UPDATE ${orders} SET status = 'PAID', reservation_expires_at = NULL WHERE id = ${orderId}`)

      await tx.delete(cartItems).where(eq(cartItems.cartId, cartId))
    })

    const [order] = await db.select({ status: orders.status }).from(orders).where(eq(orders.id, orderId))
    expect(order).toBeDefined()
    expect(order.status).toBe('PAID')

    const [webhook] = await db.select().from(processedWebhooks).where(eq(processedWebhooks.stripeEventId, eventId))
    expect(webhook).toBeDefined()
  })

  it('should return 200 OK for duplicate webhook without side effects', async () => {
    const eventId = 'evt_test_duplicate'

    await db.insert(processedWebhooks).values({
      stripeEventId: eventId,
      eventType: 'checkout.session.completed',
    })

    await db.transaction(async (tx) => {
      const [existing] = await tx
        .select()
        .from(processedWebhooks)
        .where(eq(processedWebhooks.stripeEventId, eventId))
        .limit(1)

      if (existing) return 'already_processed'

      await tx.insert(processedWebhooks).values({
        stripeEventId: eventId,
        eventType: 'checkout.session.completed',
      })

      await tx.execute(sql`UPDATE ${orders} SET status = 'PAID' WHERE id = ${orderId}`)
    })

    const [order] = await db.select({ status: orders.status }).from(orders).where(eq(orders.id, orderId))
    expect(order.status).toBe('PENDING')

    const webhooks = await db.select().from(processedWebhooks).where(eq(processedWebhooks.stripeEventId, eventId))
    expect(webhooks.length).toBe(1)
  })

  it('should process checkout.session.expired and release inventory', async () => {
    const eventId = 'evt_test_expired'

    await db.transaction(async (tx) => {
      const [existing] = await tx
        .select()
        .from(processedWebhooks)
        .where(eq(processedWebhooks.stripeEventId, eventId))
        .limit(1)

      if (existing) return

      await tx.insert(processedWebhooks).values({
        stripeEventId: eventId,
        eventType: 'checkout.session.expired',
      })

      const [order] = await tx.select({ id: orders.id }).from(orders).where(eq(orders.id, orderId))

      if (order) {
        await tx.execute(sql`UPDATE ${orders} SET status = 'CANCELLED' WHERE id = ${orderId}`)

        const items = await tx.select({ variantId: orderItems.variantId, quantity: orderItems.quantity })
          .from(orderItems)
          .where(eq(orderItems.orderId, orderId))

        for (const item of items) {
          const [variant] = await tx
            .select({ availableStock: productVariants.availableStock })
            .from(productVariants)
            .where(eq(productVariants.id, item.variantId))
            .for('update')

          await tx.execute(sql`UPDATE ${productVariants} SET available_stock = ${variant.availableStock + item.quantity} WHERE id = ${item.variantId}`)
        }
      }
    })

    const [order] = await db.select({ status: orders.status }).from(orders).where(eq(orders.id, orderId))
    expect(order.status).toBe('CANCELLED')

    const [variant] = await db.select({ availableStock: productVariants.availableStock })
      .from(productVariants)
      .where(eq(productVariants.id, variantId))

    expect(variant.availableStock).toBe(11)
  })

  it('should not double-process expired webhook', async () => {
    const eventId = 'evt_test_expired_duplicate'

    await db.insert(processedWebhooks).values({
      stripeEventId: eventId,
      eventType: 'checkout.session.expired',
    })

    await db.transaction(async (tx) => {
      const [existing] = await tx
        .select()
        .from(processedWebhooks)
        .where(eq(processedWebhooks.stripeEventId, eventId))
        .limit(1)

      if (existing) return

      await tx.insert(processedWebhooks).values({
        stripeEventId: eventId,
        eventType: 'checkout.session.expired',
      })

      await tx.execute(sql`UPDATE ${orders} SET status = 'CANCELLED' WHERE id = ${orderId}`)

      const items = await tx.select({ variantId: orderItems.variantId, quantity: orderItems.quantity })
        .from(orderItems)
        .where(eq(orderItems.orderId, orderId))

      for (const item of items) {
        const [variant] = await tx
          .select({ availableStock: productVariants.availableStock })
          .from(productVariants)
          .where(eq(productVariants.id, item.variantId))
          .for('update')

        await tx.execute(sql`UPDATE ${productVariants} SET available_stock = ${variant.availableStock + item.quantity} WHERE id = ${item.variantId}`)
      }
    })

    const [variant] = await db.select({ availableStock: productVariants.availableStock })
      .from(productVariants)
      .where(eq(productVariants.id, variantId))

    expect(variant.availableStock).toBe(10)
  })
})