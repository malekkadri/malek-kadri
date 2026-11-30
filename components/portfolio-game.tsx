'use client'

import { useState, useRef } from 'react'
import type { KeyboardEvent } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Gamepad2, RotateCcw, Check, X } from 'lucide-react'
import { TechnologyIcon } from './technology-icon'
import { projects } from '@/lib/projects'
import { experience } from '@/lib/experience'
import { education } from '@/lib/education'
import { technologyGroups } from '@/lib/technologies'
import { site } from '@/lib/site'
import './portfolio-game.css'

const zones = [
  { id: 'profile', name: 'Origin Lab', category: 'About & education', x: 17, y: 22, icon: '01', href: '/about' },
  { id: 'stack', name: 'Tech Forge', category: 'Technology stack', x: 50, y: 13, icon: '02', href: '/stack' },
  { id: 'work', name: 'Project Vault', category: 'Selected projects', x: 83, y: 22, icon: '03', href: '/work' },
  { id: 'career', name: 'Career District', category: 'Experience', x: 17, y: 78, icon: '04', href: '/experience' },
  { id: 'source', name: 'Open Source Hub', category: 'Contributions', x: 50, y: 87, icon: '05', href: '/#open-source' },
  { id: 'contact', name: 'Signal Tower', category: 'Contact', x: 83, y: 78, icon: '06', href: '/contact' },
] as const
type Zone = typeof zones[number]
type Position = { x: number; y: number }
const spawn = { x: 50, y: 50 }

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
  const panelRef = useRef<HTMLDivElement>(null)
  const near = nearestZone(position)

  function move(dx: number, dy: number) {
    if (active) return
    setPosition(p => ({ x: Math.max(7, Math.min(93, p.x + dx)), y: Math.max(7, Math.min(93, p.y + dy)) }))
  }

  function enter(zone: Zone) {
    setPosition({ x: zone.x, y: zone.y })
    setActive(zone)
    setVisited(previous => previous.includes(zone.id) ? previous : [...previous, zone.id])
    setMessage(zone.name + ' discovered.')
    // Focus the panel only when opening it, so keyboard and screen-reader users can explore its content.
    requestAnimationFrame(() => panelRef.current?.focus())
  }

  function close() {
    setActive(null)
    requestAnimationFrame(() => arenaRef.current?.focus())
  }

  function interact() {
    if (near) enter(near)
    else setMessage('Move closer to a portal, or select one on the map.')
  }

  function key(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return
    const k = event.key.toLowerCase()
    if (['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d','e','enter',' '].includes(k)) event.preventDefault()
    if (k === 'arrowup' || k === 'w') move(0,-6)
    if (k === 'arrowdown' || k === 's') move(0,6)
    if (k === 'arrowleft' || k === 'a') move(-3.5,0)
    if (k === 'arrowright' || k === 'd') move(3.5,0)
    if (k === 'e' || k === 'enter' || k === ' ') interact()
  }

  function reset() {
    setVisited([]); setPosition(spawn); setActive(null); setMessage('Mission restarted. Explore all six zones.')
    requestAnimationFrame(() => arenaRef.current?.focus())
  }

  return <main className="game-mode" id="top">
    <header className="game-top"><Link href="/" className="game-brand">MK<span>/</span>26 <small>GAME MODE</small></Link><Link href="/" className="game-exit"><ArrowLeft size={20}/> NORMAL MODE</Link></header>
    <div className="game-shell">
      <section className="game-title"><div><p className="game-kicker"><Gamepad2 size={18}/> PORTFOLIO QUEST / 01</p><h1>Digital <span>District.</span></h1><p>Explore my world. Discover what I build. Unlock all six zones.</p></div><div className="game-score"><Picture src="/images/game/energy.svg" /><div><small>DISCOVERY ENERGY</small><strong>{visited.length * 100} / 600 XP</strong><progress max={6} value={visited.length} aria-label="Zones discovered" /></div></div></section>
      <div className="game-layout">
        <section className="game-world" aria-label="Portfolio game">
          <div className="game-map-heading"><span><i/> LIVE MAP</span><span>SECTOR 01 / {visited.length} OF 6 DISCOVERED</span></div>
          <div className="game-arena" ref={arenaRef} tabIndex={0} onKeyDown={key} aria-label="Game arena. Use arrow keys or WASD to move, E to enter a nearby zone." onClick={event => { if (event.target === event.currentTarget) arenaRef.current?.focus() }}>
            {zones.map(zone => <button type="button" key={zone.id} className={'game-portal' + (visited.includes(zone.id) ? ' is-discovered' : '') + (near?.id === zone.id ? ' is-near' : '')} style={{left:zone.x+'%',top:zone.y+'%'}} onClick={() => enter(zone)} aria-label={zone.name + ', ' + zone.category + (visited.includes(zone.id) ? ', discovered' : '')}><span className="game-portal-symbol">{visited.includes(zone.id) ? <Check size={18}/> : zone.icon}</span><strong>{zone.name}</strong></button>)}
            <div className="game-player" style={{left:position.x+'%',top:position.y+'%'}} aria-hidden="true"><Picture src="/images/game/robot.svg" /><span>YOU</span></div>
          </div>
          <div className="game-controls"><div className="game-dpad" aria-label="Movement controls"><button onClick={()=>move(0,-6)} aria-label="Move up"><ArrowUp/></button><button onClick={()=>move(-3.5,0)} aria-label="Move left"><ArrowLeft/></button><button onClick={()=>move(0,6)} aria-label="Move down"><ArrowDown/></button><button onClick={()=>move(3.5,0)} aria-label="Move right"><ArrowRight/></button></div><button className="game-interact" onClick={interact}>E / ENTER ZONE</button><p>Arrow keys / WASD · E to interact · tap a portal on mobile</p></div>
          <p className="game-message" role="status">{visited.length === 6 ? 'MISSION COMPLETE — All six zones discovered! 600 XP earned.' : near ? 'Nearby: ' + near.name + ' — press E or tap the portal.' : message}</p>
        </section>
        <aside className="game-quests"><p className="game-kicker">MISSION LOG</p><h2>Explore the district.</h2><p>{visited.length} of 6 zones unlocked</p>{zones.map(zone => <button key={zone.id} onClick={()=>enter(zone)} className={'game-quest' + (visited.includes(zone.id) ? ' is-discovered' : '')}><span>{visited.includes(zone.id) ? <Check size={15}/> : zone.icon}</span><div><strong>{zone.name}</strong><small>{zone.category}</small></div><ArrowRight size={16}/></button>)}<button className="game-reset" onClick={reset}><RotateCcw size={16}/> Restart mission</button></aside>
      </div>
      {active && <section className="game-panel" ref={panelRef} tabIndex={-1} onKeyDown={event=>{if(event.key==='Escape') close()}} aria-labelledby="game-zone-title"><div className="game-panel-heading"><div><p className="game-kicker">ZONE {active.icon} / DISCOVERED</p><h2 id="game-zone-title">{active.name}</h2><p>{active.category}</p></div><button className="game-close" onClick={close} aria-label="Close zone"><X size={24}/></button></div><ZoneContent zone={active}/><div className="game-panel-footer"><button onClick={close} className="game-interact"><ArrowLeft size={17}/> Back to arena</button><Link className="game-normal-link" href={active.href}>View normal page <ArrowUpRight size={17}/></Link></div></section>}
      <footer className="game-footer"><span>MK/26 · PORTFOLIO QUEST</span><Link href="/" className="game-exit"><ArrowLeft size={18}/> BACK TO NORMAL MODE</Link></footer>
    </div>
  </main>
}
