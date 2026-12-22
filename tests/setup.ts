import { beforeEach, afterAll } from 'vitest'
import { db } from '../src/db/index'
import { products, productVariants, carts, cartItems, orders, orderItems, processedWebhooks } from '../src/db/schema'
import { eq } from 'drizzle-orm'

beforeEach(async () => {
  await db.delete(processedWebhooks)
  await db.delete(orderItems)
  await db.delete(orders)
  await db.delete(cartItems)
  await db.delete(carts)
  await db.delete(productVariants)
  await db.delete(products)
})

afterAll(async () => {
  const { conn } = await import('../src/db/index')
  await conn.end()
})