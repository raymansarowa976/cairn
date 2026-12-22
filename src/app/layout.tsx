import type { Metadata, Viewport } from 'next'
import './globals.css'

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
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://js.stripe.com" />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="sr-only focus:not-sr-only fixed top-4 left-4 z-50 px-4 py-2 bg-moss-600 text-white rounded-md">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}