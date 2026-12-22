import { describe, it, expect, beforeEach } from 'vitest'
import { db } from '../src/db/index'
import { products, productVariants, orders, orderItems } from '../src/db/schema'
import { eq, and, sql } from 'drizzle-orm'

describe('Concurrency-Safe Checkout Transactions', () => {
  let variantId: number

  beforeEach(async () => {
    const [product] = await db.insert(products).values({
      slug: 'test-pack',
      name: 'Test Pack',
      description: 'Test pack for transaction tests',
      category: 'packs',
      brand: 'Test Brand',
    }).returning({ id: products.id })

    const [variant] = await db.insert(productVariants).values({
      productId: product.id,
      sku: 'TEST-PACK-001',
      name: 'Test Pack - Medium',
      weightGrams: 500,
      priceCents: 10000,
      availableStock: 5,
    }).returning({ id: productVariants.id })

    variantId = variant.id
  })

  it('should successfully reserve inventory when stock is sufficient', async () => {
    const result = await db.transaction(async (tx) => {
      const [variant] = await tx
        .select({ availableStock: productVariants.availableStock })
        .from(productVariants)
        .where(eq(productVariants.id, variantId))
        .for('update')

      expect(variant.availableStock).toBe(5)

      await tx.execute(sql`UPDATE ${productVariants} SET available_stock = ${variant.availableStock - 2} WHERE id = ${variantId}`)

      const [order] = await tx.insert(orders).values({
        status: 'PENDING',
        subtotalCents: 20000,
        shippingCents: 0,
        taxCents: 0,
        totalCents: 20000,
        reservationExpiresAt: new Date(Date.now() + 15 * 60 * 1000),
      }).returning({ id: orders.id })

      await tx.insert(orderItems).values({
        orderId: order.id,
        variantId,
        quantity: 2,
        priceCentsAtPurchase: 10000,
        variantName: 'Test Pack - Medium',
        variantSku: 'TEST-PACK-001',
      })

      return { orderId: order.id }
    })

    expect(result.orderId).toBeDefined()

    const [updatedVariant] = await db
      .select({ availableStock: productVariants.availableStock })
      .from(productVariants)
      .where(eq(productVariants.id, variantId))

    expect(updatedVariant.availableStock).toBe(3)
  })

  it('should rollback and fail when stock is insufficient', async () => {
    await db.execute(sql`UPDATE ${productVariants} SET available_stock = 1 WHERE id = ${variantId}`)

    await expect(
      db.transaction(async (tx) => {
        const [variant] = await tx
          .select({ availableStock: productVariants.availableStock })
          .from(productVariants)
          .where(eq(productVariants.id, variantId))
          .for('update')

        if (variant.availableStock < 2) throw new Error('Insufficient stock')

        await tx.execute(sql`UPDATE ${productVariants} SET available_stock = ${variant.availableStock - 2} WHERE id = ${variantId}`)

        const [order] = await tx.insert(orders).values({
          status: 'PENDING',
          subtotalCents: 20000,
          shippingCents: 0,
          taxCents: 0,
          totalCents: 20000,
          reservationExpiresAt: new Date(Date.now() + 15 * 60 * 1000),
        }).returning({ id: orders.id })

        await tx.insert(orderItems).values({
          orderId: order.id,
          variantId,
          quantity: 2,
          priceCentsAtPurchase: 10000,
          variantName: 'Test Pack - Medium',
          variantSku: 'TEST-PACK-001',
        })

        return { orderId: order.id }
      })
    ).rejects.toThrow('Insufficient stock')

    const [variant] = await db
      .select({ availableStock: productVariants.availableStock })
      .from(productVariants)
      .where(eq(productVariants.id, variantId))

    expect(variant.availableStock).toBe(1)
  })

  it('should handle concurrent checkout attempts with row locking', async () => {
    await db.execute(sql`UPDATE ${productVariants} SET available_stock = 1 WHERE id = ${variantId}`)

    const results = await Promise.allSettled([
      db.transaction(async (tx) => {
        const [variant] = await tx
          .select({ availableStock: productVariants.availableStock })
          .from(productVariants)
          .where(eq(productVariants.id, variantId))
          .for('update')

        if (variant.availableStock < 1) throw new Error('Insufficient stock')

        await tx.execute(sql`UPDATE ${productVariants} SET available_stock = 0 WHERE id = ${variantId}`)
        return 'success'
      }),
      db.transaction(async (tx) => {
        const [variant] = await tx
          .select({ availableStock: productVariants.availableStock })
          .from(productVariants)
          .where(eq(productVariants.id, variantId))
          .for('update')

        if (variant.availableStock < 1) throw new Error('Insufficient stock')

        await tx.execute(sql`UPDATE ${productVariants} SET available_stock = 0 WHERE id = ${variantId}`)
        return 'success'
      }),
    ])

    const fulfilled = results.filter(r => r.status === 'fulfilled')
    const rejected = results.filter(r => r.status === 'rejected')

    expect(fulfilled.length).toBe(1)
    expect(rejected.length).toBe(1)
    expect(rejected[0].reason).toBeInstanceOf(Error)
    expect(rejected[0].reason.message).toBe('Insufficient stock')

    const [finalVariant] = await db
      .select({ availableStock: productVariants.availableStock })
      .from(productVariants)
      .where(eq(productVariants.id, variantId))

    expect(finalVariant.availableStock).toBe(0)
  })
})