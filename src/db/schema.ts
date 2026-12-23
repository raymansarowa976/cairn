import { pgTable, serial, varchar, text, integer, boolean, timestamp, pgEnum, uniqueIndex, index, check } from 'drizzle-orm/pg-core'
import { relations, sql } from 'drizzle-orm'

export const productCategoryEnum = pgEnum('product_category', ['packs', 'shelters', 'sleep_systems', 'cookware', 'apparel', 'accessories'])
export const orderStatusEnum = pgEnum('order_status', ['PENDING', 'PAID', 'PACKING', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'EXPIRED'])
export const webhookEventTypeEnum = pgEnum('webhook_event_type', ['checkout.session.completed', 'checkout.session.expired'])

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description').notNull(),
  category: productCategoryEnum('category').notNull(),
  brand: varchar('brand', { length: 100 }).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  categoryIdx: index('products_category_idx').on(table.category),
  isActiveIdx: index('products_is_active_idx').on(table.isActive),
  searchIdx: index('products_search_idx').on(table.name),
}))

export const productVariants = pgTable('product_variants', {
  id: serial('id').primaryKey(),
  productId: integer('product_id').notNull().references(() => products.id, { onDelete: 'cascade' }),
  sku: varchar('sku', { length: 100 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  color: varchar('color', { length: 50 }),
  size: varchar('size', { length: 50 }),
  weightGrams: integer('weight_grams').notNull(),
  capacityLiters: integer('capacity_liters'),
  priceCents: integer('price_cents').notNull(),
  availableStock: integer('available_stock').default(0).notNull(),
  imageUrl: varchar('image_url', { length: 500 }),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  productIdIdx: index('product_variants_product_id_idx').on(table.productId),
  skuIdx: uniqueIndex('product_variants_sku_idx').on(table.sku),
  weightIdx: index('product_variants_weight_grams_idx').on(table.weightGrams),
  capacityIdx: index('product_variants_capacity_liters_idx').on(table.capacityLiters),
  priceIdx: index('product_variants_price_cents_idx').on(table.priceCents),
  stockCheck: check('product_variants_stock_non_negative', sql`${table.availableStock} >= 0`),
}))

export const carts = pgTable('carts', {
  id: serial('id').primaryKey(),
  sessionId: varchar('session_id', { length: 255 }).notNull().unique(),
  userId: integer('user_id'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  sessionIdIdx: uniqueIndex('carts_session_id_idx').on(table.sessionId),
}))

export const cartItems = pgTable('cart_items', {
  id: serial('id').primaryKey(),
  cartId: integer('cart_id').notNull().references(() => carts.id, { onDelete: 'cascade' }),
  variantId: integer('variant_id').notNull().references(() => productVariants.id, { onDelete: 'cascade' }),
  quantity: integer('quantity').notNull().default(1),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  cartVariantUnique: uniqueIndex('cart_items_cart_variant_unique').on(table.cartId, table.variantId),
  cartIdIdx: index('cart_items_cart_id_idx').on(table.cartId),
}))

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull(),
  role: varchar('role', { length: 50 }).default('customer').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  emailIdx: uniqueIndex('users_email_idx').on(table.email),
}))

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id, { onDelete: 'set null' }),
  sessionId: varchar('session_id', { length: 255 }),
  status: orderStatusEnum('status').default('PENDING').notNull(),
  stripeSessionId: varchar('stripe_session_id', { length: 255 }).unique(),
  subtotalCents: integer('subtotal_cents').notNull(),
  shippingCents: integer('shipping_cents').default(0).notNull(),
  taxCents: integer('tax_cents').default(0).notNull(),
  totalCents: integer('total_cents').notNull(),
  reservationExpiresAt: timestamp('reservation_expires_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index('orders_user_id_idx').on(table.userId),
  sessionIdIdx: index('orders_session_id_idx').on(table.sessionId),
  stripeSessionIdIdx: uniqueIndex('orders_stripe_session_id_idx').on(table.stripeSessionId),
  statusIdx: index('orders_status_idx').on(table.status),
  reservationIdx: index('orders_reservation_expires_idx').on(table.reservationExpiresAt),
}))

export const orderItems = pgTable('order_items', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id').notNull().references(() => orders.id, { onDelete: 'cascade' }),
  variantId: integer('variant_id').notNull().references(() => productVariants.id, { onDelete: 'restrict' }),
  quantity: integer('quantity').notNull(),
  priceCentsAtPurchase: integer('price_cents_at_purchase').notNull(),
  variantName: varchar('variant_name', { length: 255 }).notNull(),
  variantSku: varchar('variant_sku', { length: 100 }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  orderIdIdx: index('order_items_order_id_idx').on(table.orderId),
}))

export const processedWebhooks = pgTable('processed_webhooks', {
  id: serial('id').primaryKey(),
  stripeEventId: varchar('stripe_event_id', { length: 255 }).notNull().unique(),
  eventType: webhookEventTypeEnum('event_type').notNull(),
  processedAt: timestamp('processed_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => ({
  stripeEventIdIdx: uniqueIndex('processed_webhooks_stripe_event_id_idx').on(table.stripeEventId),
}))

export const productsRelations = relations(products, ({ many }) => ({
  variants: many(productVariants),
}))

export const productVariantsRelations = relations(productVariants, ({ one, many }) => ({
  product: one(products, { fields: [productVariants.productId], references: [products.id] }),
  cartItems: many(cartItems),
  orderItems: many(orderItems),
}))

export const cartsRelations = relations(carts, ({ many, one }) => ({
  items: many(cartItems),
  user: one(users, { fields: [carts.userId], references: [users.id] }),
}))

export const cartItemsRelations = relations(cartItems, ({ one }) => ({
  cart: one(carts, { fields: [cartItems.cartId], references: [carts.id] }),
  variant: one(productVariants, { fields: [cartItems.variantId], references: [productVariants.id] }),
}))

export const usersRelations = relations(users, ({ many }) => ({
  orders: many(orders),
  carts: many(carts),
}))

export const ordersRelations = relations(orders, ({ one, many }) => ({
  user: one(users, { fields: [orders.userId], references: [users.id] }),
  items: many(orderItems),
}))

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, { fields: [orderItems.orderId], references: [orders.id] }),
  variant: one(productVariants, { fields: [orderItems.variantId], references: [productVariants.id] }),
}))

export type Product = typeof products.$inferSelect
export type NewProduct = typeof products.$inferInsert
export type ProductVariant = typeof productVariants.$inferSelect
export type NewProductVariant = typeof productVariants.$inferInsert
export type Cart = typeof carts.$inferSelect
export type NewCart = typeof carts.$inferInsert
export type CartItem = typeof cartItems.$inferSelect
export type NewCartItem = typeof cartItems.$inferInsert
export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
export type Order = typeof orders.$inferSelect
export type NewOrder = typeof orders.$inferInsert
export type OrderItem = typeof orderItems.$inferSelect
export type NewOrderItem = typeof orderItems.$inferInsert
export type ProcessedWebhook = typeof processedWebhooks.$inferSelect
export type NewProcessedWebhook = typeof processedWebhooks.$inferInsert