export default function HomePage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="relative min-h-[70vh] flex items-center justify-center bg-charcoal-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-30" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
            Cairn
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Backcountry & trail gear for the Pacific Northwest. Ultralight packs, shelters, sleep systems, and cookware.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/gear"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium bg-moss-600 text-white rounded-lg hover:bg-moss-700 transition-colors focus:ring-2 focus:ring-moss-500 focus:ring-offset-2 focus:ring-offset-charcoal-900"
            >
              Shop Gear
            </a>
            <a
              href="/gear?category=packs"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium border-2 border-slate-300 text-white rounded-lg hover:bg-slate-800 transition-colors focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-charcoal-900"
            >
              View Packs
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900 text-center mb-12">
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {[
              { name: 'Packs', href: '/gear?category=packs', icon: '🎒', count: 3 },
              { name: 'Shelters', href: '/gear?category=shelters', icon: '⛺', count: 2 },
              { name: 'Sleep Systems', href: '/gear?category=sleep_systems', icon: '🛌', count: 2 },
              { name: 'Cookware', href: '/gear?category=cookware', icon: '🍳', count: 2 },
              { name: 'Apparel', href: '/gear?category=apparel', icon: '👕', count: 1 },
              { name: 'Accessories', href: '/gear?category=accessories', icon: '🧰', count: 1 },
            ].map((cat) => (
              <a
                key={cat.name}
                href={cat.href}
                className="group bg-white rounded-xl p-6 border border-slate-200 hover:border-moss-300 hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-moss-500 focus:border-moss-500"
              >
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="text-lg font-semibold text-charcoal-900 group-hover:text-moss-700 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-slate-500 mt-1">{cat.count} products</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal-900 text-center mb-12">
            Why Cairn?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Ultralight Focus',
                description: 'Every piece of gear is selected for minimal weight without sacrificing durability. Your pack should weigh less than your water.',
              },
              {
                title: 'Pacific Northwest Tested',
                description: 'Designed for the wet, variable conditions of BC, Washington, and Oregon. Gear that performs when the weather turns.',
              },
              {
                title: 'Technical Specs First',
                description: 'Filter by weight, capacity, materials, and price. Make informed decisions with real data, not marketing fluff.',
              },
            ].map((feature) => (
              <div key={feature.title} className="text-center p-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-moss-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-moss-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-charcoal-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}