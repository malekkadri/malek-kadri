import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { navigation, site } from '@/lib/site'

export function Footer() {
  return <footer className="footer shell">
    <div className="footer-cta"><p>Have a project in mind?</p><Link href="/contact">Let&apos;s talk <ArrowUpRight aria-hidden="true" /></Link></div>
    <div className="footer-grid">
      <div><Link href="/" className="brand">MK<span>/</span>26</Link><h2>{site.name}</h2><p>Software Engineer<br />Backend &amp; Open Source</p></div>
      <nav aria-label="Footer navigation"><span>Navigate</span>{navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</nav>
      <div className="footer-links"><span>Connect</span><a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
      <div className="footer-location"><span>Location</span><p>{site.location}</p><p>Available for freelance<br />&amp; contract projects</p></div>
    </div>
    <div className="footer-bottom"><span>© 2026 Malek Kadri</span><Link href="#top">Back to top ↑</Link></div>
  </footer>
}
