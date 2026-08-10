import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'

export function Hero() {
  return <section className="hero shell" aria-labelledby="hero-title">
    <div className="hero-copy-block reveal">
      <p className="hero-name">Malek Kadri <span>— Tunis, TN</span></p>
      <p className="hero-kicker">Computer Engineer <i /> Full Stack Developer</p>
      <h1 id="hero-title">Building software<br /><span>that works in the<br />real world.</span></h1>
      <p className="hero-copy">I design and build reliable web platforms, business applications, e-commerce systems and integrations — from the interface to the APIs, databases and infrastructure behind it.</p>
      <p className="hero-copy hero-copy-secondary">I help companies launch products, automate workflows, connect existing systems and improve applications already running in production.</p>
      <div className="hero-actions"><Link className="button button-primary" href="/contact">Discuss your project <ArrowUpRight /></Link><Link className="button button-ghost" href="/work">View my work <ArrowUpRight /></Link></div>
      <div className="hero-social"><span>Connect</span><a href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
    </div>
    <div className="portrait-composition reveal reveal-delay">
      <div className="portrait-frame"><Image src="/images/profile-image-cv-v2.png" alt="Malek Kadri, computer engineer and full stack developer" fill priority sizes="(max-width: 767px) 94vw, 42vw" /></div>
      <div className="portrait-outline" aria-hidden="true" />
      <span className="portrait-coordinate coordinate-top">FRAME / 01</span><span className="portrait-coordinate coordinate-side">36.8065° N</span>
      <div className="portrait-label label-role"><span>Web / API / Cloud</span><strong>Full Stack Engineer</strong></div>
      <div className="portrait-label label-status"><span className="status-dot" /><strong>Available for projects</strong><small>Tunis / TN · MK/26</small></div>
    </div>
  </section>
}
