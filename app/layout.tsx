import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import DiscordFloatingButton from './components/DiscordFloatingButton'

export const metadata: Metadata = {
  title: {
    default: 'Elfira Studios | Premium FiveM & QB-Core Scripts',
    template: '%s | Elfira Studios',
  },
  description:
    'High-performance FiveM scripts built for production servers. Optimized, secure, and fully supported.',
  keywords: ['FiveM', 'QB-Core', 'GTA V', 'Roleplay', 'scripts', 'Elfira Studios'],
  authors: [{ name: 'Elfira Group' }],
  openGraph: {
    title: 'Elfira Studios | Premium FiveM Scripts',
    description: 'High-performance scripts built for production servers',
    url: 'https://elfiragroup.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="bg-background">
      <body className="min-h-screen flex flex-col">
        <Script src="https://checkout.tebex.io/checkout.js" strategy="lazyOnload" />
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
        <DiscordFloatingButton />
      </body>
    </html>
  )
}
