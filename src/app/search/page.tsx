import { Metadata } from 'next'
import Link from 'next/link'
import { BotanicalSprig } from '@/components/BotanicalSprig'

export const metadata: Metadata = {
  title: 'Search — Cairn',
  description: 'Search for backcountry gear by name, description, material, or SKU.',
  keywords: ['search', 'backcountry', 'gear', 'packs', 'shelters', 'sleep systems'],
}

export default function SearchPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="relative overflow-hidden bg-olive-700 text-parchment-50">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_400px_at_15%_0%,rgba(223,192,124,0.14),transparent_60%),radial-gradient(640px_360px_at_90%_100%,rgba(8,55,44,0.55),transparent_70%)]" />
        <BotanicalSprig className="pointer-events-none absolute right-10 bottom-[-3rem] hidden h-[300px] w-auto text-gold-300/20 md:block" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <p className="mb-5 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-300/90">
            <span className="h-px w-8 bg-gold-300/60" />
            Find your kit
          </p>
          <h1 className="font-serif text-5xl font-normal leading-[0.96] tracking-tight text-parchment-50 md:text-7xl">
            Search the catalog
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-parchment-100/75">
            Look up packs, shelters, sleep systems, and more by name or description.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <form
            action="/search"
            method="GET"
            className="rounded-2xl border border-pine-900/10 bg-parchment-50 p-6 shadow-[0_18px_40px_-28px_rgba(8,55,44,0.5)] sm:p-8"
          >
            <label htmlFor="q" className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-600">
              Search
            </label>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input
                id="q"
                name="q"
                type="text"
                placeholder="Try “pack”, “shelter”, “quilt”…"
                className="w-full rounded-[3px] border border-pine-900/20 bg-parchment-100/60 px-4 py-3 text-pine-950 placeholder:text-charcoal-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-300/60"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-[3px] bg-pine-900 px-6 py-3 text-sm font-medium tracking-wide text-parchment-50 transition-colors hover:bg-pine-950"
              >
                Search
              </button>
            </div>
            <p className="mt-4 text-sm leading-6 text-charcoal-600">
              Product search results are being wired up. In the meantime, browse the full catalog by category.
            </p>
          </form>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/gear" className="rounded-full border border-pine-900/15 bg-parchment-50 px-4 py-2 text-sm text-pine-900 transition-colors hover:border-gold-600/40 hover:text-gold-700">
              All gear
            </Link>
            <Link href="/gear/packs" className="rounded-full border border-pine-900/15 bg-parchment-50 px-4 py-2 text-sm text-pine-900 transition-colors hover:border-gold-600/40 hover:text-gold-700">
              Packs
            </Link>
            <Link href="/gear/shelters" className="rounded-full border border-pine-900/15 bg-parchment-50 px-4 py-2 text-sm text-pine-900 transition-colors hover:border-gold-600/40 hover:text-gold-700">
              Shelters
            </Link>
            <Link href="/gear/sleep-systems" className="rounded-full border border-pine-900/15 bg-parchment-50 px-4 py-2 text-sm text-pine-900 transition-colors hover:border-gold-600/40 hover:text-gold-700">
              Sleep systems
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
