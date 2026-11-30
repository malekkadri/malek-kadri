'use client'

import Link from 'next/link'
import { ArrowUpRight, Gamepad2, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navigation } from '@/lib/site'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16)
    update(); window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="site-nav" aria-label="Primary navigation">
        <Link href="/" className="brand" aria-label="Malek Kadri home">MK<span>/</span>26</Link>
        <>
          <div className="desktop-nav">{navigation.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}</div>
          <div className="nav-actions"><Link className="nav-game-mode" href="/game"><Gamepad2 aria-hidden="true" /> Game Mode</Link><Link className="nav-cta" href="/contact">Discuss a project <ArrowUpRight aria-hidden="true" /></Link></div>
          <button className="menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button>
        </>
      </nav>
      <div id="mobile-navigation" className={`mobile-nav ${open ? 'is-open' : ''}`}>{navigation.map((link, index) => <Link href={link.href} key={link.href} onClick={() => setOpen(false)}><span>0{index + 1}</span>{link.label}</Link>)}<Link className="mobile-project-link" href="/contact" onClick={() => setOpen(false)}>Discuss a project <ArrowUpRight aria-hidden="true" /></Link></div>
    </header>
  )
}
