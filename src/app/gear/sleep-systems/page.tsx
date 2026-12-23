import { db } from '@/db'
import { products } from '@/db/schema'
import { Metadata } from 'next'
import Link from 'next/link'
import { BotanicalSprig } from '@/components/BotanicalSprig'

export const metadata: Metadata = {
  title: 'Sleep Systems — Cairn',
  description: 'Explore our selection of ultralight sleep systems and quilts. Filter by warmth, weight, and price.',
  keywords: ['sleep system', 'quilt', 'sleeping bag', 'ultralight', 'backcountry'],
}

export default async function SleepSystemsCatalogPage() {
  const sleepRows = await db.query.products.findMany({
    where: (p, { eq }) => eq(p.category, 'sleep_systems'),
    orderBy: (p, { desc }) => [desc(p.createdAt)],
    limit: 24,
  })

  return (
    <main id="main-content" className="flex-1">
      <section className="relative overflow-hidden bg-olive-700 text-parchment-50">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_400px_at_15%_0%,rgba(223,192,124,0.14),transparent_60%),radial-gradient(640px_360px_at_90%_100%,rgba(8,55,44,0.55),transparent_70%)]" />
        <BotanicalSprig className="pointer-events-none absolute right-8 bottom-[-3rem] hidden h-[300px] w-auto text-gold-300/20 md:block" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="mb-5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-300/90">
            <span className="h-px w-8 bg-gold-300/60" />
            Category
          </p>
          <h1 className="font-serif text-5xl font-normal leading-[0.96] tracking-tight text-parchment-50 md:text-7xl">
            Sleep Systems
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-parchment-100/75">
            Warm, packable sleep setups for cold mornings and quiet camps. Rest well, walk farther.
          </p>
          <div className="mt-8">
            <Link
              href="/gear"
              className="inline-flex items-center rounded-[3px] border border-parchment-50/25 bg-parchment-50/5 px-5 py-2.5 text-sm font-medium text-parchment-50 transition-colors hover:bg-parchment-50/10"
            >
              Back to all gear
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">Collection</p>
              <h2 className="mt-3 font-serif text-4xl font-normal text-pine-950">Rest for the next mile</h2>
            </div>
            <p className="text-sm text-charcoal-600">{sleepRows.length} products</p>
          </div>
          {sleepRows.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sleepRows.map((product) => (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-xl border border-pine-900/10 bg-parchment-50 shadow-[0_1px_2px_rgba(8,55,44,0.05)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-22px_rgba(8,55,44,0.45)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-parchment-200">
                    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_30%,#f7f0e0,transparent_48%),linear-gradient(180deg,#d8c8aa_0%,#b59d78_100%)]">
                      <span className="px-6 text-center font-serif text-2xl text-pine-900/55">{product.name}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">{product.brand}</p>
                    <h3 className="mt-2 font-serif text-2xl leading-tight text-pine-950">{product.name}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-charcoal-700">{product.description}</p>
                    <div className="mt-4 border-t border-pine-900/10 pt-4 text-sm capitalize text-charcoal-600">
                      {product.category.replace('_', ' ')}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-pine-900/20 bg-parchment-50/60 p-10 text-center">
              <p className="font-serif text-2xl text-pine-950">No sleep systems listed yet</p>
              <p className="mt-2 text-sm text-charcoal-700">New sleep gear will show up here soon.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
