'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const navLinks = [
  { href: '/#work', label: 'Work' }, { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' }, { href: '/#stack', label: 'Stack' },
  { href: '/#contact', label: 'Contact' },
]

export function Navbar({ backHref, backLabel }: { backHref?: string; backLabel?: string }) {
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
        {backHref ? <Link href={backHref} className="nav-back">← {backLabel}</Link> : <>
          <div className="desktop-nav">{navLinks.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}</div>
          <div className="nav-status"><span className="status-dot" />Available</div>
          <button className="menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button>
        </>}
      </nav>
      {!backHref && <div id="mobile-navigation" className={`mobile-nav ${open ? 'is-open' : ''}`}>{navLinks.map((link, index) => <Link href={link.href} key={link.href} onClick={() => setOpen(false)}><span>0{index + 1}</span>{link.label}</Link>)}</div>}
    </header>
  )
}
