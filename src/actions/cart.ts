'use server'

import { getEnv } from '@/lib/env'
import { db } from '@/db/index'
import { carts, cartItems, productVariants } from '@/db/schema'
import { eq, and } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'

const CART_COOKIE_NAME = 'cairn_cart_id'

async function getOrCreateCart(sessionId: string) {
  let [cart] = await db.select().from(carts).where(eq(carts.sessionId, sessionId)).limit(1)

  if (!cart) {
    [cart] = await db.insert(carts).values({ sessionId }).returning()
  }

  return cart
}

export async function getCart() {
  getEnv()

  const cookieStore = await cookies()
  const sessionId = cookieStore.get(CART_COOKIE_NAME)?.value

  if (!sessionId) {
    return { items: [], subtotalCents: 0, itemCount: 0 }
  }

  const cart = await getOrCreateCart(sessionId)

  const items = await db
    .select({
      id: cartItems.id,
      quantity: cartItems.quantity,
      variantId: productVariants.id,
      sku: productVariants.sku,
      name: productVariants.name,
      color: productVariants.color,
      size: productVariants.size,
      weightGrams: productVariants.weightGrams,
      priceCents: productVariants.priceCents,
      availableStock: productVariants.availableStock,
      imageUrl: productVariants.imageUrl,
      productName: productVariants.name,
    })
    .from(cartItems)
    .innerJoin(productVariants, eq(cartItems.variantId, productVariants.id))
    .where(eq(cartItems.cartId, cart.id))

  const subtotalCents = items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return { items, subtotalCents, itemCount }
}

export async function addToCart(variantId: number, quantity: number = 1) {
  getEnv()

  if (quantity < 1) {
    return { success: false, error: 'Quantity must be at least 1' }
  }

  const cookieStore = await cookies()
  let sessionId = cookieStore.get(CART_COOKIE_NAME)?.value

  if (!sessionId) {
    sessionId = crypto.randomUUID()
    cookieStore.set(CART_COOKIE_NAME, sessionId, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 30,
      path: '/',
    })
  }

  const [variant] = await db
    .select({ availableStock: productVariants.availableStock, isActive: productVariants.isActive })
    .from(productVariants)
    .where(eq(productVariants.id, variantId))
    .limit(1)

  if (!variant || !variant.isActive) {
    return { success: false, error: 'Product variant not found' }
  }

  const cart = await getOrCreateCart(sessionId)

  const [existingItem] = await db
    .select({ quantity: cartItems.quantity })
    .from(cartItems)
    .where(and(eq(cartItems.cartId, cart.id), eq(cartItems.variantId, variantId)))
    .limit(1)

  const currentQuantity = existingItem?.quantity ?? 0
  const newQuantity = currentQuantity + quantity

  if (newQuantity > variant.availableStock) {
    return { success: false, error: `Only ${variant.availableStock} available in stock` }
  }

  if (existingItem) {
    await db
      .update(cartItems)
      .set({ quantity: newQuantity, updatedAt: new Date() })
      .where(and(eq(cartItems.cartId, cart.id), eq(cartItems.variantId, variantId)))
  } else {
    await db.insert(cartItems).values({
      cartId: cart.id,
      variantId,
      quantity: newQuantity,
    })
  }

  revalidatePath('/gear')
  revalidatePath('/cart')

  return { success: true }
}

export async function updateCartItemQuantity(variantId: number, quantity: number) {
  getEnv()

  const cookieStore = await cookies()
  const sessionId = cookieStore.get(CART_COOKIE_NAME)?.value

  if (!sessionId) {
    return { success: false, error: 'No active cart' }
  }

  if (quantity < 0) {
    return { success: false, error: 'Quantity cannot be negative' }
  }

  const [cart] = await db.select().from(carts).where(eq(carts.sessionId, sessionId)).limit(1)

  if (!cart) {
    return { success: false, error: 'Cart not found' }
  }

  if (quantity === 0) {
    await db.delete(cartItems).where(and(eq(cartItems.cartId, cart.id), eq(cartItems.variantId, variantId)))
    revalidatePath('/cart')
    return { success: true }
  }

  const [variant] = await db
    .select({ availableStock: productVariants.availableStock })
    .from(productVariants)
    .where(eq(productVariants.id, variantId))
    .limit(1)

  if (!variant || quantity > variant.availableStock) {
    return { success: false, error: `Only ${variant?.availableStock ?? 0} available in stock` }
  }

  await db
    .update(cartItems)
    .set({ quantity, updatedAt: new Date() })
    .where(and(eq(cartItems.cartId, cart.id), eq(cartItems.variantId, variantId)))

  revalidatePath('/cart')
  return { success: true }
}

export async function removeFromCart(variantId: number) {
  return updateCartItemQuantity(variantId, 0)
}

export async function clearCart() {
  getEnv()

  const cookieStore = await cookies()
  const sessionId = cookieStore.get(CART_COOKIE_NAME)?.value

  if (!sessionId) return { success: true }

  const [cart] = await db.select().from(carts).where(eq(carts.sessionId, sessionId)).limit(1)

  if (cart) {
    await db.delete(cartItems).where(eq(cartItems.cartId, cart.id))
  }

  revalidatePath('/cart')
  return { success: true }
}