'use client'

import { useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SocialLinks } from './social-links'
import { usePortraitTouch } from './use-portrait-touch'

const portrait = '/images/profile-image-cv-v2.png'
const robotPortrait = '/images/profile-robot.webp'

export function Hero() {
  const [robot, setRobot] = useState(50)
  const photoRef = useRef<HTMLDivElement>(null)
  const touch = usePortraitTouch(setRobot)

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = photoRef.current?.getBoundingClientRect()
    if (!rect || !rect.width) return
    setRobot(Math.round(Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)) * 100))
  }

  function reset(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'touch') setRobot(50)
  }

  return (
    <section className="split-home shell" aria-labelledby="split-home-title">
      <header className="split-home-header">
        <p className="split-home-kicker"><span className="status-dot" /> Malek Kadri <span>/</span> Tunis, TN</p>
        <h1 id="split-home-title">Two sides. <span>One engineer.</span></h1>
        <p>Building useful software. Giving back to the code that powers it.</p>
      </header>

      <div className="split-home-stage" style={{ '--split': `${100 - robot}%` } as CSSProperties} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
        <Link href="/work" onFocus={() => setRobot(0)} className="split-home-role split-home-engineer">
          <span className="split-home-index">01 / BUILD</span>
          <h2>engineer<span>.</span></h2>
          <p>Software engineer specializing in backend systems, PHP, Symfony, Laravel, secure APIs and multi-tenant business applications.</p>
          <span className="split-home-link">Explore my work <ArrowUpRight aria-hidden="true" /></span>
        </Link>

        <div className="split-home-portrait">
          <div className={'split-home-photo' + (touch.dragging ? ' is-touch-dragging' : '')} ref={photoRef} onPointerDown={touch.onPointerDown} onPointerMove={touch.onPointerMove} onPointerUp={touch.onPointerUp} onPointerCancel={touch.onPointerCancel} onLostPointerCapture={touch.onLostPointerCapture} tabIndex={0} role="button" aria-label="Toggle between human and robot portraits" aria-pressed={robot === 100} onClick={event => touch.onClick(event)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setRobot(value => value === 100 ? 0 : 100) } }}>
            <Image src={portrait} alt="Portrait of Malek Kadri" fill priority sizes="(max-width: 700px) 88vw, (max-width: 1020px) 55vw, 620px" className="split-home-natural" />
            <div className="split-home-code-layer" aria-hidden="true">
              <Image src={robotPortrait} alt="" fill loading="eager" sizes="(max-width: 700px) 88vw, (max-width: 1020px) 55vw, 620px" className="split-home-code-image" />
              <div className="split-home-blueprint" />
              <div className="split-home-code-text"><span>&lt;?php</span><br />namespace OpenSource;<br /><br />final class Engineer<br />&#123;<br />&nbsp; public function build(): void<br />&nbsp; &#123;<br />&nbsp;&nbsp; // Make it better.<br />&nbsp; &#125;<br />&#125;</div>
            </div>
            <div className="split-home-divider" style={{ opacity: robot === 0 || robot === 100 ? 0 : 1 }} aria-hidden="true"><span>+</span></div>
            <div className="split-home-photo-caption" aria-hidden="true"><span>01 / HUMAN</span><span>02 / ROBOT</span></div>
          </div>
        </div>

        <a href="/#open-source" onFocus={() => setRobot(100)} className="split-home-role split-home-contributor">
          <span className="split-home-index">02 / CONTRIBUTE</span>
          <h2><span>&lt;</span>coder<span>&gt;</span></h2>
          <p>Passionate about clean code, open-source software and building reliable, maintainable solutions.</p>
          <span className="split-home-link">Open-source work <ArrowUpRight aria-hidden="true" /></span>
        </a>
      </div>

      <div className="split-home-footer">
        <div className="split-home-actions">
          <Link className="button button-primary" href="/contact">Discuss your project <ArrowUpRight aria-hidden="true" /></Link>
          <Link className="button button-ghost" href="/about">More about me <ArrowUpRight aria-hidden="true" /></Link>
          <Link className="button button-ghost" href="/game/recruiter">90-sec recruiter tour <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <SocialLinks className="split-home-social" />
      </div>
      <style>{`
        .split-home { position:relative; padding:clamp(32px,5vh,64px) 0 38px; min-height:calc(100svh - 78px); display:flex; flex-direction:column; justify-content:center; }
        .split-home-header { text-align:center; position:relative; z-index:1; }
        .split-home-kicker { display:flex; align-items:center; justify-content:center; gap:10px; margin:0 0 16px; color:var(--accent); font:10px var(--font-plex-mono),monospace; letter-spacing:.16em; text-transform:uppercase; }
        .split-home-header h1 { margin:0; font-size:clamp(2.3rem,5vw,5rem); font-weight:550; line-height:1; letter-spacing:-.065em; }
        .split-home-header h1 span { color:var(--muted-foreground); }
        .split-home-header > p:last-child { margin:14px auto 0; font-size:clamp(.88rem,1.3vw,1rem); color:var(--muted-foreground); line-height:1.6; }
        .split-home-stage { --split:50%; position:relative; isolation:isolate; display:grid; grid-template-columns:minmax(0,1fr) minmax(0,2.3fr) minmax(0,1fr); align-items:center; gap:clamp(14px,2vw,30px); padding:24px 0 24px; }
        .split-home-stage::before { content:''; position:absolute; inset:0; z-index:-1; pointer-events:none; background:radial-gradient(ellipse at center,rgba(168,230,207,.12),transparent 67%),linear-gradient(90deg,var(--border) 1px,transparent 1px),linear-gradient(var(--border) 1px,transparent 1px); background-size:auto,48px 48px,48px 48px; mask-image:radial-gradient(ellipse,#000 10%,transparent 76%); opacity:.55; }
        .split-home-role { display:block; position:relative; z-index:2; padding:18px 0; min-width:0; }
        .split-home-index { color:var(--accent); font:10px var(--font-plex-mono),monospace; letter-spacing:.13em; }
        .split-home-role h2 { font-size:clamp(1.8rem,3.6vw,3.8rem); font-weight:570; letter-spacing:-.075em; line-height:1.05; margin:17px 0 18px; white-space:nowrap; }
        .split-home-role h2 span { color:var(--accent); }
        .split-home-role p { font-size:clamp(.88rem,1.28vw,1rem); line-height:1.72; margin:0; color:var(--muted-foreground); max-width:32ch; }
        .split-home-contributor { text-align:right; }
        .split-home-contributor p { margin-left:auto; }
        .split-home-contributor h2 { font-family:var(--font-plex-mono),monospace; font-size:clamp(1.65rem,3.4vw,3.6rem); font-weight:500; letter-spacing:-.1em; }
        .split-home-link { display:inline-flex; align-items:center; gap:8px; margin-top:24px; padding-bottom:6px; border-bottom:1px solid var(--border); font:10px var(--font-plex-mono),monospace; text-transform:uppercase; letter-spacing:.07em; color:var(--foreground); transition:color .2s,border-color .2s; }
        .split-home-link svg { flex:none; width:15px; height:15px; color:var(--accent); transition:transform .25s; }
        .split-home-role:hover .split-home-link,.split-home-role:focus-visible .split-home-link { color:var(--accent); border-color:var(--accent); }
        .split-home-role:hover .split-home-link svg { transform:translate(3px,-3px); }
        .split-home-portrait { position:relative; width:100%; max-width:620px; justify-self:center; padding:8px; border:1px solid var(--border); }
        .split-home-portrait::before,.split-home-portrait::after { content:''; position:absolute; width:24px; height:24px; pointer-events:none; }
        .split-home-portrait::before { top:-1px; left:-1px; border-top:1px solid var(--accent); border-left:1px solid var(--accent); }
        .split-home-portrait::after { bottom:-1px; right:-1px; border-bottom:1px solid var(--accent); border-right:1px solid var(--accent); }
        .split-home-photo { position:relative; aspect-ratio:4/4.5; overflow:hidden; background:#162321; touch-action:pan-y pinch-zoom; user-select:none; -webkit-user-select:none; }
        .split-home-photo img { object-fit:cover; object-position:center 24%; pointer-events:none; -webkit-user-drag:none; }
        .split-home-photo.is-touch-dragging .split-home-code-layer,.split-home-photo.is-touch-dragging .split-home-divider { transition:none; }
        .split-home-natural { filter:none; }
        .split-home-code-layer { position:absolute; inset:0; overflow:hidden; clip-path:inset(0 0 0 var(--split)); transition:clip-path .28s cubic-bezier(.2,.8,.2,1); background:#102a28; }
        .split-home-code-image { filter:grayscale(1) contrast(1.16) brightness(.91); }
        .split-home-blueprint { position:absolute; inset:0; background:linear-gradient(145deg,#19b979,#064e38); mix-blend-mode:color; opacity:.83; pointer-events:none; }
        .split-home-code-layer::after { content:''; position:absolute; inset:0; background:repeating-linear-gradient(0deg,transparent 0 4px,rgba(168,230,207,.12) 5px 6px),linear-gradient(transparent 35%,rgba(5,24,19,.75)); pointer-events:none; }
        .split-home-code-text { position:absolute; z-index:1; right:clamp(14px,3vw,26px); bottom:36px; text-align:left; font:clamp(8px,1vw,13px)/1.65 var(--font-plex-mono),monospace; color:#a8f6cf; text-shadow:0 1px 6px #00140d; pointer-events:none; }
        .split-home-code-text span { color:#fff; }
        .split-home-photo:focus-visible { outline:2px solid var(--accent); outline-offset:4px; }
        @media (hover:none),(pointer:coarse) { .split-home-photo { cursor:pointer; } }
        .split-home-divider { position:absolute; z-index:2; top:0; bottom:0; left:var(--split); width:1px; background:var(--accent); box-shadow:0 0 12px #a8e6cf; transition:left .28s cubic-bezier(.2,.8,.2,1),opacity .18s; pointer-events:none; }
        .split-home-divider span { display:grid; place-items:center; position:absolute; top:50%; left:0; transform:translate(-50%,-50%); width:22px; height:22px; border:1px solid var(--accent); border-radius:50%; color:var(--accent); background:#10231d; font:14px monospace; }
        .split-home-photo-caption { position:absolute; z-index:3; bottom:0; left:0; right:0; display:flex; justify-content:space-between; padding:11px; color:#e3f5ed; background:linear-gradient(transparent,rgba(0,0,0,.7)); font:8px var(--font-plex-mono),monospace; letter-spacing:.1em; pointer-events:none; }
        .split-home-footer { display:flex; flex-direction:column; align-items:center; gap:16px; text-align:center; }
        .split-home-actions,.split-home-social { display:flex; flex-wrap:wrap; justify-content:center; gap:12px; }
        .split-home-social { gap:22px; color:var(--muted-foreground); font:10px var(--font-plex-mono),monospace; text-transform:uppercase; letter-spacing:.12em; }
        .split-home-social a:hover { color:var(--accent); }
        @media (max-width:900px) and (min-width:701px) { .split-home-role h2 { font-size:clamp(1.65rem,3.7vw,2.6rem); } .split-home-stage { gap:16px; } }
        @media (max-width:700px) { .split-home { min-height:0; padding:46px 0; } .split-home-stage { grid-template-columns:repeat(2,minmax(0,1fr)); gap:20px 16px; padding:30px 0 18px; } .split-home-portrait { grid-column:1/-1; grid-row:1; max-width:480px; } .split-home-role { align-self:start; padding:0; } .split-home-role h2 { font-size:clamp(1.55rem,6vw,2.8rem); margin:10px 0; } .split-home-role p { font-size:.82rem; line-height:1.6; } .split-home-link { margin-top:14px; font-size:9px; } .split-home-actions { width:100%; } .split-home-actions .button { flex:1 1 145px; padding-inline:10px; } }
        @media (hover:none),(pointer:coarse),(prefers-reduced-motion:reduce) { .split-home-hint { display:none; } }
        @media (prefers-reduced-motion:reduce) { .split-home-code-layer,.split-home-divider { transition:none; } }
      `}</style>
    </section>
  )
}
