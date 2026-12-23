import { db } from '@/db'
import { products } from '@/db/schema'
import { Metadata } from 'next'
import Link from 'next/link'
import { BotanicalSprig } from '@/components/BotanicalSprig'

export const metadata: Metadata = {
  title: 'Gear Catalog — Cairn',
  description: 'Explore our selection of ultralight packs, shelters, sleep systems, and more. Filter by category, price, weight, and capacity.',
  keywords: ['backcountry', 'ultralight', 'gear', 'packs', 'shelters', 'sleep systems', 'cookware', 'apparel'],
}

export default async function GearCatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; maxWeight?: string; minPrice?: string; maxPrice?: string; capacity?: string; inStock?: string }>
}) {
  const params = await searchParams
  const category = params.category

  const productRows = await db.query.products.findMany({
    where: category ? (p, { eq }) => eq(p.category, category as any) : undefined,
    orderBy: (p, { desc }) => [desc(p.createdAt)],
    limit: 24,
  })

  const categories = ['packs', 'shelters', 'sleep_systems', 'cookware', 'apparel', 'accessories'] as const
  const categoryProducts = categories.reduce((acc, cat) => {
    acc[cat] = productRows.filter((p) => p.category === cat)
    return acc
  }, {} as Record<string, typeof productRows>)

  const activeLabel = category ? category.replace('_', ' ') : 'All gear'

  return (
    <main id="main-content" className="flex-1">
      <section className="relative overflow-hidden bg-olive-700 text-parchment-50">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_400px_at_15%_0%,rgba(223,192,124,0.14),transparent_60%),radial-gradient(640px_360px_at_90%_100%,rgba(8,55,44,0.55),transparent_70%)]" />
        <BotanicalSprig className="pointer-events-none absolute -left-4 bottom-[-3rem] hidden h-[340px] w-auto text-gold-300/25 md:block" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="mb-5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-300/90">
            <span className="h-px w-8 bg-gold-300/60" />
            The catalog
          </p>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-serif text-5xl font-normal leading-[0.96] tracking-tight text-parchment-50 md:text-7xl">
                Gear for the
                <span className="block italic text-gold-300">long way out.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-parchment-100/75">
                Ultralight essentials for backcountry travel. Simple, durable, and chosen for real weather.
              </p>
            </div>
            <div className="rounded-xl border border-parchment-50/15 bg-pine-950/25 px-5 py-4 text-sm text-parchment-100/75 backdrop-blur-[1px]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-300/85">Showing</p>
              <p className="mt-1 font-serif text-2xl capitalize text-parchment-50">{activeLabel}</p>
              <p className="mt-1 text-parchment-100/60">{productRows.length} products</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-14 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">Browse</p>
              <h2 className="mt-3 font-serif text-4xl font-normal text-pine-950">Shop by category</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/gear"
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  !category
                    ? 'border-pine-900 bg-pine-900 text-parchment-50'
                    : 'border-pine-900/15 bg-parchment-50 text-pine-900 hover:border-gold-600/40 hover:text-gold-700'
                }`}
              >
                All
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/gear?category=${cat}`}
                  className={`rounded-full border px-4 py-2 text-sm capitalize transition-colors ${
                    category === cat
                      ? 'border-pine-900 bg-pine-900 text-parchment-50'
                      : 'border-pine-900/15 bg-parchment-50 text-pine-900 hover:border-gold-600/40 hover:text-gold-700'
                  }`}
                >
                  {cat.replace('_', ' ')}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/gear?category=${cat}`}
                className="group relative flex min-h-[156px] flex-col justify-between rounded-xl border border-pine-900/10 bg-parchment-50/85 p-5 shadow-[0_1px_2px_rgba(8,55,44,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-gold-600/35 hover:bg-parchment-50 hover:shadow-[0_16px_34px_-22px_rgba(8,55,44,0.45)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-600/25 bg-gold-100/70 text-gold-700">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 4.5 7.5 12 12l7.5-4.5L12 3Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 7.5 7.5 4.5 7.5-4.5M4.5 12l7.5 4.5 7.5-4.5M4.5 16.5 12 21l7.5-4.5" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-serif text-2xl capitalize leading-tight text-pine-950 transition-colors group-hover:text-gold-700">
                    {cat.replace('_', ' ')}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal-600">{categoryProducts[cat].length} products</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-pine-900/10 bg-parchment-200/60 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">Field picks</p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-pine-950">Latest in the shop</h2>
          </div>
          {productRows.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {productRows.map((product) => (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-xl border border-pine-900/10 bg-parchment-50 shadow-[0_1px_2px_rgba(8,55,44,0.05)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-22px_rgba(8,55,44,0.45)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-parchment-200">
                    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_30%,#f7f0e0,transparent_48%),linear-gradient(180deg,#d8c8aa_0%,#b59d78_100%)]">
                      <span className="px-6 text-center font-serif text-2xl text-pine-900/55">
                        {product.name.split(' ').slice(0, 2).join(' ')}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">{product.brand}</p>
                    <h3 className="mt-2 font-serif text-2xl leading-tight text-pine-950">{product.name}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-charcoal-700">{product.description}</p>
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-pine-900/10 pt-4">
                      <span className="text-xs capitalize tracking-wide text-charcoal-600">{product.category.replace('_', ' ')}</span>
                      <span className="text-sm font-medium text-pine-800">View details</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-pine-900/20 bg-parchment-50/60 p-10 text-center">
              <p className="font-serif text-2xl text-pine-950">No products to show yet</p>
              <p className="mt-2 text-sm text-charcoal-700">Check back soon as the catalog gets stocked.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
