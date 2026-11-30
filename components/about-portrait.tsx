'use client'

import { useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import Image from 'next/image'
import './about-portrait.css'
import { usePortraitTouch } from './use-portrait-touch'

export function AboutPortrait() {
  const [robot, setRobot] = useState(50)
  const touch = usePortraitTouch(setRobot)
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (rect.width) setRobot(Math.round(Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)) * 100))
  }
  function toggle() { setRobot(value => value === 100 ? 0 : 100) }
  return <div className={'about-portrait about-portrait-interactive' + (touch.dragging ? ' is-touch-dragging' : '')} style={{ '--portrait-split': (100 - robot) + '%' } as CSSProperties}
    role="button" tabIndex={0} aria-label="Toggle human and robot portraits" aria-pressed={robot === 100}
    onPointerDown={touch.onPointerDown} onPointerMove={event => { touch.onPointerMove(event); move(event) }} onPointerUp={touch.onPointerUp} onLostPointerCapture={touch.onLostPointerCapture} onPointerLeave={event => { if (event.pointerType !== 'touch') setRobot(50) }}
    onPointerCancel={event => { touch.onPointerCancel(event); if (event.pointerType !== 'touch') setRobot(50) }}
    onClick={event => touch.onClick(event, true)} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle() } }}>
    <Image src="/images/profile-image-cv-v2.png" alt="Malek Kadri, software engineer based in Tunis" fill priority sizes="(max-width: 767px) 100vw, 44vw" />
    <div className="about-portrait-robot" aria-hidden="true">
      <Image src="/images/profile-robot.webp" alt="" fill loading="eager" sizes="(max-width: 767px) 100vw, 44vw" />
      <div className="about-portrait-tint" />
      <pre className="about-portrait-code">{'<?php\nnamespace OpenSource;\n\nfinal class Engineer\n{\n  public function build(): void\n  {\n    // Make it better.\n  }\n}'}</pre>
    </div>
    <div className="about-portrait-divider" style={{ opacity: robot === 0 || robot === 100 ? 0 : 1 }} aria-hidden="true" />
    <span>PROFILE / MK-26</span>
  </div>
}
