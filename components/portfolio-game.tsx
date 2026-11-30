'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import type { PointerEvent } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Gamepad2, RotateCcw, Check, X, Maximize, Minimize } from 'lucide-react'
import { TechnologyIcon } from './technology-icon'
import { projects } from '@/lib/projects'
import { experience } from '@/lib/experience'
import { education } from '@/lib/education'
import { technologyGroups } from '@/lib/technologies'
import { site } from '@/lib/site'
import './portfolio-game.css'

const zones = [
  { id: 'profile', name: 'Origin Lab', category: 'About & education', x: 18, y: 22, icon: '01', href: '/about' },
  { id: 'stack', name: 'Tech Forge', category: 'Technology stack', x: 49, y: 16, icon: '02', href: '/stack' },
  { id: 'work', name: 'Project Vault', category: 'Selected projects', x: 83, y: 34, icon: '03', href: '/work' },
  { id: 'career', name: 'Career District', category: 'Experience', x: 23, y: 76, icon: '04', href: '/experience' },
  { id: 'source', name: 'Open Source Hub', category: 'Contributions', x: 57, y: 63, icon: '05', href: '/#open-source' },
  { id: 'contact', name: 'Signal Tower', category: 'Contact', x: 82, y: 85, icon: '06', href: '/contact' },
] as const
type Zone = typeof zones[number]
type Position = { x: number; y: number }
const spawn = { x: 39, y: 46 }

function nearestZone(position: Position) {
  return zones.find(zone => Math.hypot((position.x - zone.x) * 1.73, position.y - zone.y) <= 15)
}

function Picture({ src, alt = '', className = '' }: { src: string; alt?: string; className?: string }) {
  // Local, static assets; avoids extra remote services and image transformation requests.
  return <img src={src} alt={alt} className={className} draggable={false} />
}

function ZoneContent({ zone }: { zone: Zone }) {
  if (zone.id === 'profile') return <><div className="game-profile"><Picture src="/images/profile-robot.webp" alt="Robot portrait" /><div><h3>{site.name}</h3><p>{site.title}</p><p>{site.location}</p></div></div>{education.map(item => <article className="game-record" key={item.degree}><Picture src={item.logo} /><div><small>{item.period}</small><h3>{item.degree}</h3><p>{item.institution}</p></div></article>)}</>
  if (zone.id === 'stack') return <>{technologyGroups.map(group => <section key={group.name} className="game-tech-group"><h3>{group.name}</h3><div className="game-tech-list">{group.technologies.map(name => <span key={name}><TechnologyIcon name={name} />{name}</span>)}</div></section>)}</>
  if (zone.id === 'work') return <div className="game-project-list">{projects.map(project => <article key={project.slug}>{project.image ? <Picture src={project.image} alt={project.imageAlt} /> : <div className="game-project-placeholder">{project.name}</div>}<div><small>{project.category}</small><h3>{project.name}</h3><p>{project.description}</p><Link href={'/work/' + project.slug}>Explore case study <ArrowUpRight size={15} /></Link></div></article>)}</div>
  if (zone.id === 'career') return <>{experience.map(item => <article key={item.slug} className="game-record">{item.logo && <Picture src={item.logo} />}<div><small>{item.period}</small><h3>{item.company}</h3><p>{item.role}</p><p>{item.summary}</p></div></article>)}</>
  if (zone.id === 'source') return <>{['Symfony','Laravel','PHP'].map(name => <article className="game-record" key={name}><TechnologyIcon name={name} /><div><h3>{name}</h3><a href={'https://github.com/search?q=' + encodeURIComponent('author:malekkadri is:pr is:merged org:' + name.toLowerCase()) + '&type=pullrequests'} target="_blank" rel="noreferrer">Explore merged pull requests <ArrowUpRight size={15} /></a></div></article>)}<p>Discover current contributions through GitHub.</p></>
  return <><p>Have a project in mind? Open a communication channel.</p><div className="game-social">{[{name:'Gmail',href:'mailto:'+site.email},{name:'LinkedIn',href:site.linkedin},{name:'GitHub',href:site.github}].map(item => <a key={item.name} href={item.href} target={item.name === 'Gmail' ? undefined : '_blank'} rel="noreferrer"><TechnologyIcon name={item.name}/>{item.name}<ArrowUpRight size={16}/></a>)}</div></>
}

export function PortfolioGame() {
  const [position, setPosition] = useState<Position>(spawn)
  const [visited, setVisited] = useState<Zone['id'][]>([])
  const [active, setActive] = useState<Zone | null>(null)
  const [message, setMessage] = useState('Explore all six zones to unlock the mission.')
  const arenaRef = useRef<HTMLDivElement>(null)
  const gameRef = useRef<HTMLElement>(null)
  const [fullscreen, setFullscreen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const immersive = fullscreen || expanded

  useEffect(() => {
    const sync = () => setFullscreen(document.fullscreenElement === gameRef.current)
    document.addEventListener('fullscreenchange', sync)
    sync()
    return () => document.removeEventListener('fullscreenchange', sync)
  }, [])

  const toggleFullscreen = useCallback(async () => {
    if (document.fullscreenElement === gameRef.current && document.exitFullscreen) {
      await document.exitFullscreen().catch(() => undefined)
      return
    }
    if (expanded) { setExpanded(false); return }
    const root = gameRef.current
    if (root?.requestFullscreen && document.fullscreenEnabled) {
      try { await root.requestFullscreen(); return } catch { /* Mobile browser fallback. */ }
    }
    setExpanded(true)
  }, [expanded])

  useEffect(() => {
    if (!expanded) return
    const escape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape' && !panelRef.current?.open) setExpanded(false)
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [expanded])
  const panelRef = useRef<HTMLDialogElement>(null)
  const held = useRef(new Set<string>())
  const positionRef = useRef<Position>(spawn)
  const target = useRef<Position | null>(null)
  const [moving, setMoving] = useState(false)
  const [facing, setFacing] = useState(1)
  const activeRef = useRef<Zone | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const near = nearestZone(position)

  const updatePosition = useCallback((next: Position) => {
    positionRef.current = next
    setPosition(next)
  }, [])

  const enter = useCallback((zone: Zone) => {
    if (activeRef.current) return
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    held.current.clear()
    target.current = null
    setMoving(false)
    activeRef.current = zone
    updatePosition({ x: zone.x, y: zone.y })
    setActive(zone)
    setVisited(previous => previous.includes(zone.id) ? previous : [...previous, zone.id])
    setMessage(zone.name + ' discovered.')
  }, [updatePosition])

  const close = useCallback(() => {
    panelRef.current?.close()
    activeRef.current = null
    setActive(null)
    requestAnimationFrame(() => {
      const el = opener.current
      if (el?.isConnected && el !== document.body) el.focus({ preventScroll: true })
      else arenaRef.current?.focus({ preventScroll: true })
    })
  }, [])

  const interact = useCallback(() => {
    if (activeRef.current) return
    const zone = nearestZone(positionRef.current)
    if (zone) enter(zone)
    else setMessage('Move closer to a portal, or select one on the map.')
  }, [enter])

  useEffect(() => {
    if (!active) return
    const dialog = panelRef.current
    if (!dialog) return
    dialog.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [active])

  useEffect(() => {
    const keys: Record<string, string> = { arrowup:'up', w:'up', arrowdown:'down', s:'down', arrowleft:'left', a:'left', arrowright:'right', d:'right' }
    function down(event: globalThis.KeyboardEvent) {
      if (activeRef.current || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      const el = event.target
      if (el instanceof HTMLElement && (el.isContentEditable || ['INPUT','TEXTAREA','SELECT'].includes(el.tagName))) return
      const k = event.key.toLowerCase()
      if (keys[k]) {
        event.preventDefault()
        target.current = null
        held.current.add('key:' + k + ':' + keys[k])
      } else if (k === 'e' || ((k === 'enter' || k === ' ') && !(el instanceof HTMLElement && el.closest('button,a')))) {
        event.preventDefault()
        if (!event.repeat) interact()
      }
    }
    function up(event: globalThis.KeyboardEvent) {
      const k = event.key.toLowerCase()
      if (keys[k]) held.current.delete('key:' + k + ':' + keys[k])
    }
    function clear() { held.current.clear(); target.current = null; setMoving(false) }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', clear)
    document.addEventListener('visibilitychange', clear)
    let frame = 0
    let last = 0
    let wasMoving = false
    function tick(now: number) {
      const dt = last ? Math.min((now - last) / 1000, .05) : 0
      last = now
      const directions = [...held.current].map(key => key.split(':').at(-1))
      let dx = Number(directions.includes('right')) - Number(directions.includes('left'))
      let dy = Number(directions.includes('down')) - Number(directions.includes('up'))
      const p = positionRef.current
      const rect = arenaRef.current?.getBoundingClientRect()
      const ratio = rect && rect.height ? rect.width / rect.height : 1.73
      if (!dx && !dy && target.current) {
        dx = (target.current.x - p.x) * ratio
        dy = target.current.y - p.y
        if (Math.hypot(dx, dy) < 1.3) { target.current = null; dx = 0; dy = 0 }
      }
      const length = Math.hypot(dx, dy)
      const walking = !activeRef.current && length > 0
      if (walking && dt) {
        const step = Math.min(34 * dt, target.current ? length : Infinity)
        if (dx) setFacing(dx < 0 ? -1 : 1)
        const next = { x: Math.max(6, Math.min(94, p.x + dx / length * step / ratio)), y: Math.max(9, Math.min(93, p.y + dy / length * step)) }
        if (next.x !== p.x || next.y !== p.y) updatePosition(next)
      }
      if (walking !== wasMoving) { wasMoving = walking; setMoving(walking) }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', clear)
      document.removeEventListener('visibilitychange', clear)
      held.current.clear()
    }
  }, [interact, updatePosition])

  function padDown(event: PointerEvent<HTMLButtonElement>, direction: string) {
    if (event.button !== 0 || activeRef.current) return
    event.preventDefault()
    target.current = null
    event.currentTarget.setPointerCapture(event.pointerId)
    held.current.add('touch:' + event.pointerId + ':' + direction)
  }

  function padUp(event: PointerEvent<HTMLButtonElement>, direction: string) {
    held.current.delete('touch:' + event.pointerId + ':' + direction)
  }

  function step(direction: string) {
    if (activeRef.current) return
    target.current = null
    const p = positionRef.current
    updatePosition({ x: Math.max(6, Math.min(94, p.x + (direction === 'right' ? 4 : direction === 'left' ? -4 : 0))), y: Math.max(9, Math.min(93, p.y + (direction === 'down' ? 6 : direction === 'up' ? -6 : 0))) })
  }

  function walkTo(event: PointerEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest('button')) return
    if (!event.isPrimary || event.button !== 0 || activeRef.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    target.current = { x: Math.max(6, Math.min(94, (event.clientX - rect.left) / rect.width * 100)), y: Math.max(9, Math.min(93, (event.clientY - rect.top) / rect.height * 100)) }
    arenaRef.current?.focus({ preventScroll: true })
  }

  function reset() {
    held.current.clear()
    target.current = null
    setVisited([]); updatePosition(spawn); setActive(null); setMoving(false); setMessage('Mission restarted. Explore all six zones.')
    arenaRef.current?.focus({ preventScroll: true })
  }

  return <main className={'game-mode' + (immersive ? ' game-immersive' : '') + (expanded ? ' game-expanded' : '')} ref={gameRef} id="top">
    <header className="game-top"><Link href="/" className="game-brand">MK<span>/</span>26 <small>GAME MODE</small></Link><div className="game-top-actions"><button type="button" className="game-fullscreen" onClick={toggleFullscreen} aria-pressed={immersive} aria-label={immersive ? 'Exit fullscreen' : 'Enter fullscreen'}>{immersive ? <Minimize size={19}/> : <Maximize size={19}/>}<span>{immersive ? 'EXIT FULLSCREEN' : 'FULLSCREEN'}</span></button><Link href="/" className="game-exit"><ArrowLeft size={20}/> NORMAL MODE</Link></div></header>
    <div className="game-shell">
      <section className="game-title"><div><p className="game-kicker"><Gamepad2 size={18}/> PORTFOLIO QUEST / 01</p><h1>Digital <span>District.</span></h1><p>Explore my world. Discover what I build. Unlock all six zones.</p></div><div className="game-score"><Picture src="/images/game/energy.svg" /><div><small>DISCOVERY ENERGY</small><strong>{visited.length * 100} / 600 XP</strong><progress max={6} value={visited.length} aria-label="Zones discovered" /></div></div></section>
      <div className="game-layout">
        <section className="game-world" aria-label="Portfolio game">
          <div className="game-map-heading"><span><i/> LIVE MAP</span><span>SECTOR 01 / {visited.length} OF 6 DISCOVERED</span></div>
          <div className="game-arena" ref={arenaRef} tabIndex={0} aria-label="Game arena. Hold arrow keys or WASD to move, E to enter a nearby zone. Tap the floor to walk." onPointerDown={walkTo}>
            <div className="game-spawn" style={{left:spawn.x+'%',top:spawn.y+'%'}} aria-hidden="true"><span>MK / 26</span><small>SPAWN</small></div>{zones.map(zone => <button type="button" key={zone.id} data-zone={zone.id} className={'game-portal' + (visited.includes(zone.id) ? ' is-discovered' : '') + (near?.id === zone.id ? ' is-near' : '')} style={{left:zone.x+'%',top:zone.y+'%'}} onClick={() => enter(zone)} aria-label={zone.name + ', ' + zone.category + (visited.includes(zone.id) ? ', discovered' : '')}><span className="game-portal-symbol">{visited.includes(zone.id) ? <Check size={16}/> : zone.icon}</span><span className="game-portal-art" aria-hidden="true"><TechnologyIcon name={({profile:"PHP",stack:"Symfony",work:"Laravel",career:"Git",source:"GitHub",contact:"Gmail"})[zone.id]} /></span><strong>{zone.name}</strong></button>)}
            <div className={'game-player' + (moving ? ' is-walking' : '')} style={{left:position.x+'%',top:position.y+'%'}} aria-hidden="true"><div className="game-player-sprite" style={{transform: 'scaleX(' + facing + ')'}}><Picture src="/images/game/robot.svg" /></div><span>YOU</span></div>
          </div>
          <div className="game-controls"><div className="game-dpad" aria-label="Movement controls">{([{dir:'up',Icon:ArrowUp},{dir:'left',Icon:ArrowLeft},{dir:'down',Icon:ArrowDown},{dir:'right',Icon:ArrowRight}] as const).map(({dir,Icon})=><button type="button" key={dir} className={'game-pad-'+dir} onPointerDown={event=>padDown(event,dir)} onPointerUp={event=>padUp(event,dir)} onPointerCancel={event=>padUp(event,dir)} onLostPointerCapture={event=>padUp(event,dir)} onClick={event=>{if(event.detail===0)step(dir)}} aria-label={'Move '+dir}><Icon/></button>)}</div><button className="game-interact" onClick={interact}>E / ENTER ZONE</button><p>Hold WASD / arrows · E to enter · tap ground to walk</p></div>
          <p className="game-message" role="status">{visited.length === 6 ? 'MISSION COMPLETE — All six zones discovered! 600 XP earned.' : near ? 'Nearby: ' + near.name + ' — press E or tap the portal.' : message}</p>
        </section>
        <aside className="game-quests"><p className="game-kicker">MISSION LOG</p><h2>Explore the district.</h2><p>{visited.length} of 6 zones unlocked</p>{zones.map(zone => <button key={zone.id} onClick={()=>enter(zone)} className={'game-quest' + (visited.includes(zone.id) ? ' is-discovered' : '')}><span>{visited.includes(zone.id) ? <Check size={15}/> : zone.icon}</span><div><strong>{zone.name}</strong><small>{zone.category}</small></div><ArrowRight size={16}/></button>)}<button className="game-reset" onClick={reset}><RotateCcw size={16}/> Restart mission</button></aside>
      </div>
      {active && <dialog className="game-panel game-dialog" ref={panelRef} onCancel={event=>{event.preventDefault();close()}} aria-labelledby="game-zone-title" onClick={event=>{if(event.target===event.currentTarget){const r=event.currentTarget.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close()}}}><div className="game-panel-heading"><div><p className="game-kicker">ZONE {active.icon} / DISCOVERED</p><h2 id="game-zone-title">{active.name}</h2><p>{active.category}</p></div><button autoFocus className="game-close" onClick={close} aria-label="Close zone"><X size={24}/></button></div><div className="game-dialog-body"><ZoneContent zone={active}/></div><div className="game-panel-footer"><button onClick={close} className="game-interact"><ArrowLeft size={17}/> Back to arena</button><Link className="game-normal-link" href={active.href}>View normal page <ArrowUpRight size={17}/></Link></div></dialog>}
      <footer className="game-footer"><span>MK/26 · PORTFOLIO QUEST</span><Link href="/" className="game-exit"><ArrowLeft size={18}/> BACK TO NORMAL MODE</Link></footer>
    </div>
  </main>
}
