# Cairn

Backcountry & trail gear for the Pacific Northwest. Ultralight packs, shelters, sleep systems, cookware, and apparel.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4
- **Database**: PostgreSQL 18
- **ORM**: Drizzle ORM
- **Payments**: Stripe (Checkout + Webhooks)
- **Package Manager**: pnpm
- **Containerization**: Docker & Docker Compose
- **Testing**: Vitest
- **Validation**: Zod

## Quick Start

### Prerequisites

- Node.js 20+
- pnpm 9+
- Docker & Docker Compose
- Stripe account (for payments)

### Local Development with Docker

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Add your Stripe keys to `.env`:
   ```env
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```

3. Start all services:
   ```bash
   docker compose up --build
   ```

   This starts:
   - `cairn_web` (Next.js on port 3000)
   - `cairn_db` (PostgreSQL 18 on port 5432)
   - `cairn_stripe_cli` (forwards webhooks to local)

4. Visit http://localhost:3000

### Local Development without Docker

1. Start PostgreSQL:
   ```bash
   docker compose up -d db
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Push schema and seed database:
   ```bash
   pnpm db:push
   pnpm db:seed
   ```

4. Start development server:
   ```bash
   pnpm dev
   ```

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run TypeScript type checking |
| `pnpm test` | Run Vitest tests |
| `pnpm db:push` | Push schema to database |
| `pnpm db:migrate` | Run migrations |
| `pnpm db:seed` | Seed database with gear data |
| `pnpm db:studio` | Open Drizzle Studio |

## Project Structure

```
cairn/
├── docker-compose.yml          # Multi-container orchestration
├── Dockerfile                  # Next.js container build
├── drizzle.config.ts           # Drizzle Kit configuration
├── package.json
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (shop)/             # Public storefront routes
│   │   ├── (admin)/            # Protected admin routes
│   │   ├── api/
│   │   │   └── webhooks/
│   │   │       └── stripe/     # Stripe webhook handler
│   │   ├── globals.css         # Tailwind v4 + Cairn theme
│   │   └── layout.tsx          # Root layout
│   ├── actions/                # Server Actions (cart, checkout)
│   ├── db/
│   │   ├── index.ts            # Database connection
│   │   ├── schema.ts           # Drizzle schema
│   │   └── seed.ts             # Seed script
│   ├── lib/                    # Utilities (env, Stripe, formatting)
│   └── middleware.ts           # Environment validation
└── tests/                      # Vitest integration tests
    ├── setup.ts
    ├── transactions.test.ts
    └── webhook-idempotency.test.ts
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `STRIPE_SECRET_KEY` | Yes | Stripe secret key (sk_test_...) |
| `STRIPE_WEBHOOK_SECRET` | Yes | Stripe webhook secret (whsec_...) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Yes | Stripe publishable key (pk_test_...) |
| `NODE_ENV` | No | Environment (development/production/test) |

## Database Schema

Key tables:
- `products` - Gear items (packs, shelters, etc.)
- `product_variants` - SKUs with weight, capacity, price, stock
- `carts` / `cart_items` - Guest and user carts
- `orders` / `order_items` - Immutable order records
- `processed_webhooks` - Idempotency keys for Stripe events
- `users` - Customer accounts

## Testing

Run all tests:
```bash
pnpm test
```

Tests cover:
- **Transaction safety**: Concurrent checkout with row locking (`SELECT ... FOR UPDATE`)
- **Webhook idempotency**: Duplicate event handling, inventory release on expiry

## Docker Services

| Service | Image | Ports | Volume |
|---------|-------|-------|--------|
| `web` | Local build | 3000:3000 | - |
| `db` | postgres:18-alpine | 5432:5432 | `cairn_pgdata` |
| `stripe-cli` | stripe/stripe-cli | Internal | - |

## License

MIT