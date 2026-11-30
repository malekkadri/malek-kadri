'use client'

import { useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import Image from 'next/image'
import './contact-portrait.css'

export function ContactPortrait() {
  const [robot, setRobot] = useState(50)

  function move(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    setRobot(Math.round(Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)) * 100))
  }

  function leave(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'touch') setRobot(50)
  }

  return <figure className="contact-portrait">
    <button type="button" className="contact-portrait__photo" style={{ '--split': (100 - robot) + '%' } as CSSProperties}
      aria-label="Switch between human and robot portraits"
      aria-pressed={robot === 100}
      onPointerMove={move} onPointerLeave={leave} onPointerCancel={leave}
      onClick={() => setRobot(value => value === 100 ? 0 : 100)}>
      <Image src="/images/profile-image-cv-v2.png" alt="Malek Kadri" fill sizes="(max-width: 767px) 90vw, 400px" className="contact-portrait__human" />
      <div className="contact-portrait__robot" aria-hidden="true">
        <Image src="/images/profile-robot.webp" alt="" fill sizes="(max-width: 767px) 90vw, 400px" />
        <div className="contact-portrait__tint" />
        <pre className="contact-portrait__code">{'<?php\n\nfinal class Connection\n{\n  public function connect(): void\n  {\n    // Let’s build together.\n  }\n}'}</pre>
      </div>
      <span className="contact-portrait__divider" style={{ opacity: robot === 0 || robot === 100 ? 0 : 1 }} aria-hidden="true" />
      <span className="contact-portrait__labels" aria-hidden="true"><span>01 / HUMAN</span><span>02 / ROBOT</span></span>
    </button>
    <figcaption><span className="status-dot" /> READY TO CONNECT <span>MK / 26</span></figcaption>
  </figure>
}
