# Project Acceptance Criteria: **Cairn**
**Domain:** Direct-to-Consumer Backcountry & Trail Gear E-Commerce Platform  
**Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4, PostgreSQL 18, Drizzle ORM, Stripe, Docker  

---

## 1. Infrastructure & Developer Experience (Docker & CI)
- [ ] **Single-Command Boot:** Running `docker compose up --build` cleanly starts `cairn_web`, `cairn_db`, and `cairn_stripe_cli` with zero manual intervention.
- [ ] **Database Persistence & Seeding:** PostgreSQL data persists across container restarts via the `cairn_pgdata` volume, and a single command (`pnpm db:seed`) populates realistic backcountry gear (packs, shelters, cookware, apparel) with multi-attribute variants and technical specs.
- [ ] **Environment Validation:** Missing or malformed environment variables (`DATABASE_URL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`) fail loudly at build/boot time via a centralized Zod environment schema rather than failing mid-request.
- [ ] **Automated Quality Gates:** `pnpm typecheck` (`tsc --noEmit`), `pnpm lint`, and `pnpm test` (Vitest integration tests for transactions and webhook idempotency) all exit with status `0`.

---

## 2. Storefront Discovery, Filtering & Search (User Experience)
- [ ] **Server-Rendered Catalog & SEO:** Category pages (`/gear`, `/packs`, `/shelters`, `/sleep-systems`) and Product Detail Pages (`/products/[slug]`) render via Next.js Server Components with dynamic metadata (title, OpenGraph tags, canonical URLs) and valid `Product` JSON-LD structured data.
- [ ] **Faceted Spec Filtering (URL-Driven):** Users can filter gear by category, price range, max trail weight (`weight_grams`), capacity (`capacity_liters`), and `inStock` status. Filter state persists in URL query parameters (`?category=packs&maxWeight=900&inStock=true`) so links are shareable and bookmarkable.
- [ ] **Full-Text Search:** A search bar queries product titles, descriptions, materials (e.g., *Dyneema*, *Titanium*, *Merino*), and SKUs via PostgreSQL `tsvector` / GIN indexes, returning relevant matches in under 150ms.
- [ ] **Dynamic Variant Selection:** On product detail pages, selecting combinations of options (e.g., *Size: Large* + *Color: Moss Green*) dynamically updates the displayed price, SKU, variant-specific imagery, and real-time stock badge (*In Stock*, *Low Stock — 2 left*, or *Out of Stock*) without full-page reloads.

---

## 3. Shopping Cart & Session Persistence
- [ ] **Frictionless Guest Carts:** Users can add items, update quantities, and remove items without creating an account. Cart state is backed by PostgreSQL and linked to an HTTP-only, `SameSite=Lax` signed cookie (`cairn_cart_id`).
- [ ] **Slide-Over Cart Drawer:** Adding an item opens a responsive cart drawer showing line items, variant details, unit prices, subtotal, and free-shipping threshold progress, with optimistic UI feedback and stock cap enforcement (users cannot add more units than currently available).
- [ ] **Guest-to-User Cart Merge:** When an anonymous shopper logs into an existing account, any items in their guest cart automatically merge into their persistent account cart (summing quantities up to available stock limits) and clean up the orphaned guest cart record.

---

## 4. Concurrency-Safe Checkout & Order Lifecycle
- [ ] **Atomic Inventory Reservation:** Clicking **Proceed to Checkout** executes a PostgreSQL transaction using row-level locking (`SELECT ... FOR UPDATE`) on the target `product_variants` rows:
  - If all items have `available_stock >= requested_quantity`, stock is immediately decremented, a `PENDING` order is created with snapshotted item prices (`price_cents_at_purchase`), and a `15-minute` reservation expiration timestamp is set.
  - If any item lacks sufficient stock, the entire transaction rolls back and surfaces a clear message identifying the unavailable item.
- [ ] **Expired Hold Reclamation:** A scheduled cleanup job (or lazy check on checkout/catalog queries) automatically releases stock back to `available_stock` and marks abandoned `PENDING` orders as `EXPIRED` once their `15-minute` reservation window passes without payment.
- [ ] **Hosted Stripe Checkout Integration:** The user is redirected to Stripe Checkout populated with snapshotted line items, shipping options, and the internal `order_id` embedded in session metadata.
- [ ] **Idempotent Webhook Fulfillment:** `POST /api/webhooks/stripe` verifies the `Stripe-Signature` header and checks a `processed_webhooks` table for `event.id`:
  - Duplicate webhook deliveries return `200 OK` immediately with zero side effects.
  - Valid `checkout.session.completed` events atomically record `event.id`, transition the order from `PENDING` to `PAID`, clear the reservation expiration, and empty the user's cart.
  - `checkout.session.expired` events release held inventory and mark the order `CANCELLED`.

---

## 5. Customer Accounts & Order Tracking
- [ ] **Authentication Flow:** Users can sign up, sign in, and sign out securely using hashed passwords (Argon2 or bcrypt) and HTTP-only session cookies.
- [ ] **Order History & Receipts:** Authenticated users can view a chronological list of past orders showing order number, date, fulfillment status (`PAID`, `PACKING`, `SHIPPED`, `DELIVERED`), itemized variants, snapshotted prices, and shipping summary.
- [ ] **Post-Checkout Confirmation Page:** Completing Stripe Checkout redirects to `/checkout/success?session_id=...`, displaying a verified order summary even before the user creates an account.

---

## 6. Storefront Admin Operations (`/admin`)
- [ ] **Role-Based Route Protection:** All `/admin/*` routes and admin Server Actions verify an `ADMIN` role on the server session; unauthorized users receive a `404` or redirect to login.
- [ ] **Catalog & Variant CRUD:** Admins can create new products, add/edit SKU variants (setting weight in grams, dimensions, price in cents, and stock count), and toggle product active/archived visibility.
- [ ] **Fulfillment State Machine:** Admins can view incoming orders, filter by status, and transition orders through valid states (`PAID` → `PACKING` → `SHIPPED` → `DELIVERED`) with tracking number entry and timestamped audit logs.

---

## 7. Visual Polish, Accessibility & Performance
- [ ] **Cohesive Outdoor Aesthetic (Tailwind v4):** Custom `@theme` tokens (slate, moss, charcoal, warm sandstone) are applied consistently across light-mode surfaces, crisp `1px` borders, and clear typographic hierarchy.
- [ ] **Core Web Vitals Targets:**
  - **LCP (Largest Contentful Paint):** `< 2.5s` on catalog and product pages using `next/image` with explicit width/height and priority loading on hero/primary product images.
  - **CLS (Cumulative Layout Shift):** `< 0.1` across variant switches, image galleries, and filter updates.
  - **INP (Interaction to Next Paint):** `< 200ms` for variant selection, filter toggles, and cart quantity adjustments.
- [ ] **Mobile-First & Keyboard Accessible:** Full mobile responsiveness down to `375px` viewport width (collapsible filter drawer on mobile), semantic HTML landmarks, visible focus rings, and ARIA labels on icon buttons and interactive drawers.