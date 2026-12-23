import type { Metadata, Viewport } from 'next'
import { DM_Sans, Fraunces } from 'next/font/google'
import Link from 'next/link'
import './globals.css'
import { BotanicalSprig } from '@/components/BotanicalSprig'
import { RidgePanel } from '@/components/RidgePanel'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Cairn — Backcountry & Trail Gear',
    template: '%s | Cairn',
  },
  description: 'Your go-to place for ultralight backcountry and trail gear. Packs, shelters, sleep systems, cookware, and apparel for the Pacific Northwest and beyond.',
  keywords: ['backcountry', 'ultralight', 'hiking', 'backpacking', 'gear', 'packs', 'shelters', 'sleep systems'],
  authors: [{ name: 'Cairn Gear Co.' }],
  creator: 'Cairn Gear Co.',
  publisher: 'Cairn Gear Co.',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Cairn',
    title: 'Cairn — Backcountry & Trail Gear',
    description: 'Your go-to place for ultralight backcountry and trail gear.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Cairn Backcountry Gear',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cairn — Backcountry & Trail Gear',
    description: 'Your go-to place for ultralight backcountry and trail gear.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4efe3' },
    { media: '(prefers-color-scheme: dark)', color: '#08372c' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

const footerShopLinks = [
  { label: 'All gear', href: '/gear' },
  { label: 'Packs', href: '/gear/packs' },
  { label: 'Shelters', href: '/gear/shelters' },
  { label: 'Sleep systems', href: '/gear/sleep-systems' },
]

const footerLearnLinks = [
  { label: 'Search gear', href: '/search' },
  { label: 'Packs catalog', href: '/gear/packs' },
  { label: 'Shelters catalog', href: '/gear/shelters' },
  { label: 'Sleep systems', href: '/gear/sleep-systems' },
]

const footerConnectLinks = [
  { label: 'Email us', href: 'mailto:hello@cairngear.co' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
]

const socialIcons = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    path: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    path: (
      <path d="M13.5 20v-6.2h2.1l.3-2.4h-2.4V9.8c0-.7.2-1.2 1.2-1.2h1.3V6.4c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.2v1.9H8.8v2.4h2.1V20h2.6z" fill="currentColor" stroke="none" />
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com',
    path: (
      <>
        <rect x="3.5" y="6.5" width="17" height="11" rx="3" />
        <path d="M10.4 9.6l4.2 2.4-4.2 2.4V9.6z" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://tiktok.com',
    path: (
      <>
        <path d="M14 4.5v9.6a3 3 0 1 1-2.4-2.9" />
        <path d="M14 4.5c.4 2 1.7 3.3 3.7 3.5" />
      </>
    ),
  },
]

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable}`}>
      <head>
        <link rel="dns-prefetch" href="https://js.stripe.com" />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-pine-900 focus:text-parchment-50 focus:rounded-md focus:shadow-md">
          Skip to main content
        </a>

        {/* Announcement strip */}
        <div className="w-full bg-pine-900 text-parchment-100/80">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em]">
            <p className="text-gold-300/90">Pacific Northwest field goods</p>
            <p className="hidden text-parchment-100/65 sm:block">Built for wet trails, long miles, and light packs</p>
          </div>
        </div>

        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-pine-900/10 bg-parchment-50/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
            <Link href="/" className="group inline-flex items-baseline gap-2.5 text-pine-950 no-underline">
              <span className="font-serif text-2xl font-semibold tracking-tight">Cairn</span>
              <span className="hidden text-[10px] uppercase tracking-[0.24em] text-pine-700/70 sm:inline">Outfitting Co.</span>
            </Link>
            <nav aria-label="Primary" className="flex items-center gap-5 text-sm font-medium text-pine-900/85">
              <Link href="/gear" className="transition-colors hover:text-gold-700">Shop Gear</Link>
              <Link href="/gear/packs" className="hidden transition-colors hover:text-gold-700 md:inline">Packs</Link>
              <Link href="/gear/shelters" className="hidden transition-colors hover:text-gold-700 md:inline">Shelters</Link>
              <Link href="/gear/sleep-systems" className="hidden transition-colors hover:text-gold-700 lg:inline">Sleep Systems</Link>
              <Link
                href="/search"
                className="rounded-full border border-pine-900/20 bg-parchment-50/70 px-3.5 py-1.5 text-pine-900 transition-colors hover:border-gold-600/50 hover:bg-gold-50 hover:text-gold-800"
              >
                Search
              </Link>
            </nav>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        {/* Footer */}
        <footer className="relative">
          {/* Stay connected — olive band with botanical sprig + ridge panels */}
          <section id="stay-connected" className="relative overflow-hidden bg-olive-700 text-parchment-50">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_360px_at_18%_10%,rgba(223,192,124,0.14),transparent_65%),radial-gradient(600px_340px_at_88%_90%,rgba(8,55,44,0.4),transparent_70%)]" />
            <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 md:py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
              {/* Left: ridge panel with gold sprig beneath */}
              <div className="relative hidden lg:block">
                <div className="relative ml-8 mt-10 aspect-[4/3] w-[84%] overflow-hidden rounded-2xl border border-parchment-50/15 shadow-[0_26px_60px_-30px_rgba(4,36,29,0.85)]">
                  <RidgePanel id="footer-ridge-a" variant="dusk" className="h-full w-full" />
                </div>
                <BotanicalSprig className="pointer-events-none absolute -bottom-10 left-0 h-60 w-auto text-gold-300/85" />
              </div>

              {/* Center: Stay Connected */}
              <div className="mx-auto w-full max-w-md text-left">
                <h2 className="font-serif text-3xl font-normal tracking-tight text-parchment-50 sm:text-4xl">
                  Stay Connected
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-6 text-parchment-100/75">
                  Join for field notes, early access to limited seasonal gear, and practical ultralight tips for the Pacific Northwest.
                </p>
                <form className="mt-7 space-y-2.5">
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email here"
                    className="h-11 w-full rounded-[3px] border border-transparent bg-parchment-50 px-4 text-sm text-pine-950 placeholder:text-charcoal-400 focus:outline-none focus:ring-2 focus:ring-gold-300"
                  />
                  <button
                    type="submit"
                    className="h-11 w-full rounded-[3px] border border-gold-300/35 bg-pine-900 text-sm font-medium tracking-wide text-parchment-50 transition-colors hover:bg-pine-950"
                  >
                    Join the Trail List
                  </button>
                </form>
              </div>

              {/* Right: forest ridge panel */}
              <div className="hidden lg:block">
                <div className="relative ml-auto aspect-[4/5] w-[76%] max-w-[230px] overflow-hidden rounded-2xl border border-parchment-50/15 shadow-[0_26px_60px_-30px_rgba(4,36,29,0.85)]">
                  <RidgePanel id="footer-ridge-b" variant="forest" className="h-full w-full" />
                </div>
              </div>
            </div>
          </section>

          {/* Deep pine footer columns */}
          <section className="relative overflow-hidden bg-pine-900 text-parchment-100">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_400px_at_10%_0%,rgba(223,192,124,0.08),transparent_60%)]" />
            <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
              <div>
                <h3 className="font-serif text-2xl font-normal text-parchment-50">About</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-parchment-100/65">
                  Thoughtful backcountry gear for the Pacific Northwest. Light on your back, steady in bad weather, and at home on the long way out.
                </p>
                <div className="mt-6 flex items-center gap-2">
                  {socialIcons.map((icon) => (
                    <a
                      key={icon.label}
                      href={icon.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={icon.label}
                      className="grid h-9 w-9 place-items-center rounded-[4px] bg-gold-400 text-pine-950 transition-colors hover:bg-gold-300"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]" aria-hidden="true">
                        {icon.path}
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-serif text-xl font-normal text-parchment-50">Shop</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-parchment-100/65">
                  {footerShopLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="no-underline transition-colors hover:text-gold-300">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-xl font-normal text-parchment-50">Learn</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-parchment-100/65">
                  {footerLearnLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="no-underline transition-colors hover:text-gold-300">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-xl font-normal text-parchment-50">Connect</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-parchment-100/65">
                  {footerConnectLinks.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="no-underline transition-colors hover:text-gold-300">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative border-t border-parchment-50/10 px-6 py-5 text-xs text-parchment-100/45">
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
                <span>© 2026 Cairn Gear Co.</span>
                <span className="hidden sm:inline">Made for the long way out.</span>
              </div>
            </div>
          </section>
        </footer>
      </body>
    </html>
  )
}
