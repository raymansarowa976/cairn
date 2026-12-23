import { BotanicalSprig } from '@/components/BotanicalSprig'
import { RidgePanel } from '@/components/RidgePanel'

const categories = [
  { name: 'Packs', href: '/gear?category=packs', note: 'Carry systems', count: 3 },
  { name: 'Shelters', href: '/gear?category=shelters', note: 'Storm-ready cover', count: 2 },
  { name: 'Sleep Systems', href: '/gear?category=sleep_systems', note: 'Warmth & rest', count: 2 },
  { name: 'Cookware', href: '/gear?category=cookware', note: 'Trail kitchen', count: 2 },
  { name: 'Apparel', href: '/gear?category=apparel', note: 'Layering pieces', count: 1 },
  { name: 'Accessories', href: '/gear?category=accessories', note: 'Small essentials', count: 1 },
]

const standards = [
  {
    title: 'Ultralight focus',
    description: 'Minimal weight without fragile gear. Carry what matters, leave the rest behind.',
  },
  {
    title: 'PNW tested',
    description: 'Built around wet weather, brushy trails, and the kind of conditions that expose weak kit.',
  },
  {
    title: 'Specs first',
    description: 'Weight, capacity, materials, and price up front. Real numbers, plain language.',
  },
]

export default function HomePage() {
  return (
    <main id="main-content" className="flex-1">
      {/* Hero */}
      <section className="relative overflow-hidden bg-pine-900 text-parchment-50">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_480px_at_12%_0%,rgba(223,192,124,0.14),transparent_60%),radial-gradient(760px_520px_at_88%_100%,rgba(70,83,59,0.55),transparent_65%)]" />
        <BotanicalSprig className="pointer-events-none absolute -left-6 bottom-[-2rem] hidden h-[420px] w-auto text-gold-300/25 md:block" />

        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-16 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-300/90">
              <span className="h-px w-8 bg-gold-300/60" />
              Backcountry provisions
            </p>
            <h1 className="text-balance font-serif text-5xl font-normal leading-[0.98] tracking-tight text-parchment-50 sm:text-6xl md:text-7xl">
              Gear that feels
              <span className="block italic text-gold-300">at home outside.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-parchment-100/75 md:text-xl">
              Ultralight packs, shelters, sleep systems, and trail essentials chosen for the wet, rugged miles of the Pacific Northwest.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="/gear"
                className="inline-flex items-center justify-center rounded-[3px] bg-gold-400 px-7 py-3.5 text-base font-medium text-pine-950 shadow-sm transition-colors hover:bg-gold-300 focus:ring-2 focus:ring-gold-300 focus:ring-offset-2 focus:ring-offset-pine-900"
              >
                Shop the catalog
              </a>
              <a
                href="/gear?category=packs"
                className="inline-flex items-center justify-center rounded-[3px] border border-parchment-50/25 bg-parchment-50/5 px-7 py-3.5 text-base font-medium text-parchment-50 transition-colors hover:bg-parchment-50/10 focus:ring-2 focus:ring-parchment-100 focus:ring-offset-2 focus:ring-offset-pine-900"
              >
                Browse packs
              </a>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-parchment-50/10 pt-8">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-parchment-100/50">Crafted for</dt>
                <dd className="mt-1.5 font-serif text-xl text-parchment-50">Wet trails</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-parchment-100/50">Built around</dt>
                <dd className="mt-1.5 font-serif text-xl text-parchment-50">Light loads</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-parchment-100/50">Rooted in</dt>
                <dd className="mt-1.5 font-serif text-xl text-parchment-50">The PNW</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="relative ml-auto aspect-[4/5] w-full max-w-[400px] overflow-hidden rounded-2xl border border-parchment-50/15 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)]">
              <RidgePanel id="hero-ridge" variant="dusk" className="h-full w-full" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine-950/80 via-pine-950/25 to-transparent p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-200/90">Field notes</p>
                <p className="mt-1 font-serif text-2xl text-parchment-50">The Cairn Standard</p>
              </div>
            </div>
            <div className="absolute -left-4 -bottom-5 hidden rounded-xl border border-parchment-50/15 bg-pine-950/85 px-5 py-4 shadow-xl backdrop-blur-sm sm:block">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-300/90">Every gram earns its place</p>
              <p className="mt-1 font-serif text-lg text-parchment-50">No dead weight. No gimmicks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-700">The catalog</p>
              <h2 className="mt-3 font-serif text-4xl font-normal text-pine-950 md:text-5xl">Shop by category</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-charcoal-700">
              Simple, durable essentials for the long way out. Start with what carries the trip.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {categories.map((cat) => (
              <a
                key={cat.name}
                href={cat.href}
                className="group relative flex min-h-[176px] flex-col justify-between rounded-xl border border-pine-900/10 bg-parchment-50/85 p-5 shadow-[0_1px_2px_rgba(8,55,44,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-gold-600/35 hover:bg-parchment-50 hover:shadow-[0_16px_34px_-22px_rgba(8,55,44,0.45)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-600/25 bg-gold-100/70 text-gold-700">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 4.5 7.5 12 12l7.5-4.5L12 3Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 7.5 7.5 4.5 7.5-4.5M4.5 12l7.5 4.5 7.5-4.5M4.5 16.5 12 21l7.5-4.5" />
                    </svg>
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-charcoal-500">{cat.count} items</span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl leading-tight text-pine-950 transition-colors group-hover:text-gold-700">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-sm text-charcoal-600">{cat.note}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Why Cairn — olive band */}
      <section className="relative overflow-hidden bg-olive-700 px-6 py-20 text-parchment-50">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_380px_at_85%_10%,rgba(223,192,124,0.12),transparent_60%)]" />
        <BotanicalSprig className="pointer-events-none absolute -right-4 -top-10 hidden h-[360px] w-auto text-gold-300/20 lg:block" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-300/90">Why Cairn</p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-parchment-50 md:text-5xl">
                Made for the map, not the showroom.
              </h2>
              <p className="mt-5 max-w-md text-base leading-7 text-parchment-100/70">
                We keep the selection tight and the details honest, so you can spend less time comparing tabs and more time outside.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {standards.map((feature, index) => (
                <div key={feature.title} className="rounded-xl border border-parchment-50/15 bg-pine-950/20 p-6 backdrop-blur-[1px]">
                  <p className="font-serif text-3xl text-gold-300/85">0{index + 1}</p>
                  <h3 className="mt-4 font-serif text-2xl font-normal text-parchment-50">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-parchment-100/70">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-16">
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl border border-pine-900/10 bg-pine-950 px-8 py-10 text-parchment-50 md:flex-row md:items-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_300px_at_15%_0%,rgba(223,192,124,0.16),transparent_65%)]" />
          <div className="relative">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-300/90">Ready when you are</p>
            <h2 className="mt-3 font-serif text-3xl font-normal md:text-4xl">Pack lighter. Go farther.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-parchment-100/70">
              Browse the full catalog and find the pieces that fit your route, your weather, and your pace.
            </p>
          </div>
          <a
            href="/gear"
            className="relative inline-flex items-center justify-center rounded-[3px] bg-gold-400 px-6 py-3 text-sm font-semibold text-pine-950 transition-colors hover:bg-gold-300"
          >
            Explore all gear
          </a>
        </div>
      </section>
    </main>
  )
}
