'use client'

import { usePathname } from 'next/navigation'
import type { CSSProperties } from 'react'
import './route-intro.css'

type Tile = { src: string; wide?: boolean }
type Mode = 'vortex' | 'gallery' | 'network' | 'timeline' | 'stack' | 'portrait' | 'signal'
type Scene = { label: string; subtitle: string; mode: Mode; tiles: Tile[] }

const tech = (...names: string[]): Tile[] => names.map(name => ({ src: '/images/technologies/' + name + '.svg' }))
const screenshot = (name: string): Tile => ({ src: '/images/' + name + '.webp', wide: true })
const homeTiles = tech('php', 'symfony', 'laravel', 'postgresql', 'docker', 'redis', 'java', 'kubernetes', 'react', 'git', 'typescript', 'rabbitmq')
const projects = ['prisme-crm', 'menzzo', 'ameubleo', 'eco-call', 'france-expert-isolation', 'myvillarise', 'auditvision']
const scenes: Record<string, Scene> = {
  home: { label: 'MK / 26', subtitle: 'Engineering in motion', mode: 'vortex', tiles: homeTiles },
  work: { label: 'Selected work', subtitle: 'Systems with a purpose', mode: 'gallery', tiles: projects.map(screenshot) },
  expertise: { label: 'Expertise', subtitle: 'Connected by design', mode: 'network', tiles: tech('symfony', 'laravel', 'postgresql', 'rabbitmq', 'redis', 'docker', 'kubernetes', 'git') },
  experience: { label: 'Experience', subtitle: 'Building over time', mode: 'timeline', tiles: ['menzzo', 'ameubleo', 'eco-call', 'france-expert-isolation', 'prisme-crm', 'auditvision'].map(screenshot) },
  stack: { label: 'Technology stack', subtitle: 'Tools for the right problem', mode: 'stack', tiles: tech('php', 'symfony', 'laravel', 'java', 'spring', 'postgresql', 'redis', 'docker', 'typescript', 'vuejs', 'react', 'git') },
  about: { label: 'About me', subtitle: 'Two sides. One engineer.', mode: 'portrait', tiles: [{ src: '/images/profile-image-cv-v2.png' }, { src: '/images/profile-robot.webp' }, ...tech('php', 'symfony', 'laravel', 'github')] },
  contact: { label: 'Contact', subtitle: 'Opening a connection', mode: 'signal', tiles: tech('gmail', 'linkedin', 'github') },
}
const pending: Scene = { label: 'MK / 26', subtitle: 'Loading the next page', mode: 'vortex', tiles: tech('php', 'symfony', 'laravel', 'git', 'docker', 'postgresql') }

function getScene(path: string): Scene {
  const [, section, slug] = path.split('/')
  if (section === 'work' && slug && projects.includes(slug)) {
    return { ...scenes.work, label: 'Case study', subtitle: 'Exploring the implementation', tiles: [screenshot(slug), ...tech('php', 'git', 'postgresql', 'docker')] }
  }
  return scenes[section || 'home'] ?? scenes.home
}

function tileStyle(index: number, count: number, mode: Mode): CSSProperties {
  const angle = index * Math.PI * 2 / count - Math.PI / 2
  const radius = mode === 'gallery' || mode === 'timeline' ? 39 : 42
  const polar = (a: number, r: number) => [Math.cos(a) * r, Math.sin(a) * r]
  const start = polar(angle - 2.1, radius * .08)
  const middle = polar(angle - 1.2, radius * .70)
  const end = polar(angle, radius)
  const exit = polar(angle + .55, radius * 1.3)
  let x = end[0], y = end[1]
  if (mode === 'gallery') { x = (index % 3 - 1) * 32; y = (Math.floor(index / 3) - 1) * 25 }
  if (mode === 'stack') { x = (index % 4 - 1.5) * 24; y = (Math.floor(index / 4) - 1) * 24 }
  if (mode === 'timeline') { x = (index - (count - 1) / 2) * 16; y = index % 2 === 0 ? -20 : 20 }
  if (mode === 'portrait' && index < 2) { x = index === 0 ? -17 : 17; y = 0 }
  if (mode === 'portrait' && index >= 2) { x = (index % 2 === 0 ? -1 : 1) * 40; y = index < 4 ? -29 : 29 }
  if (mode === 'signal') { x = (index - 1) * 32; y = 0 }
  return {
    '--sx': start[0] + 'cqi', '--sy': start[1] + 'cqi',
    '--mx': middle[0] + 'cqi', '--my': middle[1] + 'cqi',
    '--tx': x + 'cqi', '--ty': y + 'cqi',
    '--ex': exit[0] + 'cqi', '--ey': exit[1] + 'cqi',
    '--delay': (index % 6) * 24 + 'ms',
    '--index': index,
  } as CSSProperties
}

function SceneVisual({ scene, loading = false }: { scene: Scene; loading?: boolean }) {
  return <div className={'route-intro route-intro--' + scene.mode + (loading ? ' route-intro--pending' : '')} aria-hidden="true">
    <div className="route-intro__stage">
      <div className="route-intro__grid" />
      <div className="route-intro__orbit route-intro__orbit--outer" />
      <div className="route-intro__orbit route-intro__orbit--inner" />
      <div className="route-intro__core"><span>MK<span className="route-intro__slash">/</span>26</span></div>
      {scene.tiles.map((tile, index) => <div key={tile.src + index} className={'route-intro__tile' + (tile.wide ? ' route-intro__tile--wide' : '') + (scene.mode === 'portrait' && index < 2 ? ' route-intro__tile--portrait' : '')} style={tileStyle(index, scene.tiles.length, scene.mode)}>
        {/* Decorative local assets; intentionally not routed through image optimization. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={tile.src} alt="" draggable={false} />
      </div>)}
    </div>
    <div className="route-intro__caption"><strong>{scene.label}</strong><span>{scene.subtitle}</span></div>
  </div>
}

export function RouteIntro() {
  const pathname = usePathname()
  if (!pathname || (pathname === '/game' || pathname.startsWith('/game/'))) return null
  return <SceneVisual key={pathname} scene={getScene(pathname)} />
}

export function RouteLoading() {
  return <><span className="route-intro__sr" role="status">Loading page</span><SceneVisual scene={pending} loading /></>
}
