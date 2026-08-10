import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: { default: 'Malek Kadri — Full Stack Developer & Computer Engineer', template: '%s | Malek Kadri' },
  description: 'Portfolio of Malek Kadri, a computer engineer building production-ready web applications, backend systems, APIs, e-commerce platforms, and cloud infrastructure.',
  authors: [{ name: 'Malek Kadri' }],
  creator: 'Malek Kadri',
  metadataBase: new URL(site.url),
  openGraph: { title: 'Malek Kadri — Full Stack Developer & Computer Engineer', description: 'Full-stack engineering for business applications, ERP/CRM, e-commerce, APIs, automation, and production systems.', type: 'website', locale: 'en_US', siteName: 'Malek Kadri', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Malek Kadri — Computer Engineer and Full Stack Developer' }] },
  twitter: { card: 'summary_large_image', title: 'Malek Kadri — Full Stack Developer & Computer Engineer', description: 'Building software that works in the real world.', images: ['/opengraph-image'] },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#101315' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: site.name, jobTitle: ['Computer Engineer', 'Full Stack Developer'], address: { '@type': 'PostalAddress', addressLocality: 'Tunis', addressCountry: 'TN' }, sameAs: [site.github, site.linkedin], email: `mailto:${site.email}` }
  return <html lang="en"><body className="antialiased"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
