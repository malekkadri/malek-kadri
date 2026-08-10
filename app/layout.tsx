import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex-mono' })

export const metadata: Metadata = {
  title: 'Malek Kadri — Computer Engineer & Full-stack Developer',
  description: 'Portfolio of Malek Kadri, a product-oriented computer engineer building full-stack platforms, business systems, and e-commerce ecosystems.',
  generator: 'v0.app',
  openGraph: { title: 'Malek Kadri — Full-stack Developer', description: 'Building software that works in the real world.', type: 'website' },
}

export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#101315' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${dmSans.variable} ${plexMono.variable}`}><body className="antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
