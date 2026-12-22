import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    testTimeout: 10000,
    pool: 'threads',
    fileParallelism: false,
    sequence: { hooks: 'list' },
    env: {
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/cairn_test',
      STRIPE_SECRET_KEY: 'sk_test_doesnotmatter',
      STRIPE_WEBHOOK_SECRET: 'whsec_doesnotmatter',
      NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: 'pk_test_doesnotmatter',
      NODE_ENV: 'test',
    },
  },
})