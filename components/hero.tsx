import Image from 'next/image'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'

export function Hero() {
  return <section className="hero shell" aria-labelledby="hero-title">
    <div className="hero-copy-block reveal">
      <p className="hero-name">Malek Kadri <span>— Tunis, TN</span></p>
      <p className="hero-kicker">Computer Engineer <i /> Full Stack Developer</p>
      <h1 id="hero-title">Building software<br /><span>that works in the<br />real world.</span></h1>
      <p className="hero-copy">I build production-ready web applications, business platforms, APIs, e-commerce systems, and the cloud infrastructure that keeps them dependable.</p>
      <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowDownRight /></a><a className="button button-ghost" href="#contact">Contact me <ArrowUpRight /></a></div>
      <div className="hero-social"><span>Connect</span><a href="https://github.com/malek-kadri" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://linkedin.com/in/malek-kadri" target="_blank" rel="noreferrer">LinkedIn ↗</a></div>
    </div>
    <div className="portrait-composition reveal reveal-delay">
      <div className="portrait-frame"><Image src="/images/malek-kadri.jpg" alt="Portrait of Malek Kadri" fill priority sizes="(max-width: 767px) 100vw, 42vw" /></div>
      <div className="portrait-outline" aria-hidden="true" />
      <span className="portrait-coordinate coordinate-top">FRAME / 01</span><span className="portrait-coordinate coordinate-side">36.8065° N</span>
      <div className="portrait-label label-role"><span>Discipline</span><strong>Full Stack Engineer</strong></div>
      <div className="portrait-label label-status"><span className="status-dot" /><strong>Available for opportunities</strong><small>Tunis, Tunisia · EST. 2022</small></div>
    </div>
  </section>
}
