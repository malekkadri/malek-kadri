import { Suspense } from 'react'
import { RouteIntro } from '@/components/route-intro'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: { default: 'Malek Kadri — Software Engineer — Backend & Open Source', template: '%s | Malek Kadri' },
  description: 'Portfolio of Malek Kadri, a software engineer specializing in PHP, Symfony, Laravel, backend systems, ERP, CRM and open-source contributions.',
  authors: [{ name: 'Malek Kadri' }],
  creator: 'Malek Kadri',
  metadataBase: new URL(site.url),
  openGraph: { title: 'Malek Kadri — Software Engineer — Backend & Open Source', description: 'Backend engineering for ERP, CRM and e-commerce, with contributions to Symfony, Laravel and PHP.', type: 'website', locale: 'en_US', siteName: 'Malek Kadri', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Malek Kadri — Software Engineer — Backend & Open Source' }] },
  twitter: { card: 'summary_large_image', title: 'Malek Kadri — Software Engineer — Backend & Open Source', description: 'Building software that works in the real world.', images: ['/opengraph-image'] },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#101315' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = { '@context': 'https://schema.org', '@type': 'Person', name: site.name, jobTitle: 'Software Engineer', address: { '@type': 'PostalAddress', addressLocality: 'Tunis', addressCountry: 'TN' }, sameAs: [site.github, site.linkedin], email: `mailto:${site.email}` }
  return <html lang="en"><body className="antialiased"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />{children}<Suspense fallback={null}><RouteIntro /></Suspense>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
