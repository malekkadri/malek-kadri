import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: { default: 'Malek Kadri — Full Stack Developer & Computer Engineer', template: '%s | Malek Kadri' },
  description: 'Portfolio of Malek Kadri, a computer engineer building production-ready web applications, backend systems, APIs, e-commerce platforms, and cloud infrastructure.',
  authors: [{ name: 'Malek Kadri' }],
  creator: 'Malek Kadri',
  openGraph: { title: 'Malek Kadri — Full Stack Developer & Computer Engineer', description: 'Full-stack engineering for web applications, APIs, e-commerce systems, and cloud infrastructure.', type: 'website', locale: 'en_US', siteName: 'Malek Kadri Portfolio' },
  twitter: { card: 'summary', title: 'Malek Kadri — Full Stack Developer & Computer Engineer', description: 'Building software that works in the real world.' },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#101315' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
