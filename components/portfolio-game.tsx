'use client'

import { useState, useRef, useEffect, useCallback, memo } from 'react'
import type { PointerEvent } from 'react'
import Link from 'next/link'
import { ArrowUpRight, ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Gamepad2, RotateCcw, Check, X, Maximize, Minimize } from 'lucide-react'
import { TechnologyIcon } from './technology-icon'
import { projects } from '@/lib/projects'
import { experience } from '@/lib/experience'
import { education } from '@/lib/education'
import { technologyGroups } from '@/lib/technologies'
import { site } from '@/lib/site'
import type { Contribution } from '@/lib/github-contributions'
import './portfolio-game.css'
import { cityObstacles, slide, findPath, fixedSteps, FIXED_STEP } from './game-world-physics'
import type { Obstacle, SimulationFrame, MotionIntegrator } from './game-world-physics'
import { roomFloors,roomSpawns,roomAnchors,roomNpcPositions,roomShardPositions } from './game-room-layout'
import { useGameAudio } from './use-game-audio'
import { GameGuide } from './game-guide'
import { PhaserWorld } from './phaser-world'
import { GameIntro } from './game-intro'

const zones = [
  { id: 'profile', name: 'Education Academy', category: 'About & education', x: 18, y: 22, icon: '01', href: '/about' },
  { id: 'stack', name: 'Technology Laboratory', category: 'Technology stack', x: 49, y: 16, icon: '02', href: '/stack' },
  { id: 'work', name: 'Project Museum', category: 'Selected projects', x: 83, y: 34, icon: '03', href: '/work' },
  { id: 'career', name: 'Career District', category: 'Experience', x: 23, y: 76, icon: '04', href: '/experience' },
  { id: 'source', name: 'Open Source HQ', category: 'Contributions', x: 57, y: 63, icon: '05', href: '/#open-source' },
  { id: 'contact', name: 'Recruitment Center', category: 'Contact', x: 82, y: 85, icon: '06', href: '/contact' },
] as const
type Zone = typeof zones[number]
type Position = { x: number; y: number }
type Shard = Position & { id:string; name:string; room:Zone['id']|null; hint:string; color:string }
const shardDefinitions:Shard[]=[
  {id:'origin',name:'Origin key',room:'profile',x:31,y:65,hint:'Look between the Academy exhibits and its entrance.',color:'#f5cd8f'},
  {id:'logic',name:'Logic key',room:'stack',x:50,y:47,hint:'Search the center of the Technology Laboratory.',color:'#78d9ed'},
  {id:'build',name:'Build key',room:'work',x:34,y:82,hint:'Explore the lower aisle of the Project Museum.',color:'#d3b2ff'},
  {id:'career',name:'Career key',room:'career',x:37,y:40,hint:'Follow the middle corridor of the Career District.',color:'#f5cd8f'},
  {id:'source',name:'Source key',room:'source',x:58,y:76,hint:'Check the southern section of Open Source HQ.',color:'#8ff8ae'},
  {id:'signal',name:'Signal key',room:null,x:46,y:78,hint:'A signal pulses south of the city spawn, outside the buildings.',color:'#99b6ff'},
]
const shards=shardDefinitions.map(s=>({...s,...(s.room?roomShardPositions[s.room]:undefined)}))
const vaultPosition={x:71,y:17}
const distance=(a:Position,b:Position)=>Math.hypot((a.x-b.x)*1.4,a.y-b.y)
type NPC = Position & { id:string; name:string; zone:Zone['id']; room:Zone['id']|null; color:string; lines:string[] }
const npcDefinitions:NPC[]=[
  {id:'navigator',name:'NAVI-26',zone:'profile',room:null,x:38,y:31,color:'#a8f6cf',lines:['Welcome to Night City! Visit each district to earn discovery XP.','The Education Academy holds three chapters of my engineering journey.','Use E to interact, Shift to sprint, and Overview to see the entire map.']},
  {id:'curator',name:'ARCH-01',zone:'work',room:null,x:69,y:48,color:'#d3b2ff',lines:['The Project Museum contains real case studies.','Start with Prisme CRM to discover multi-tenant architecture, secure APIs and business automation.']},
  {id:'professor',name:'PROF-03',zone:'profile',room:'profile',x:12,y:80,color:'#f5cd8f',lines:['Welcome to the Academy. Explore all three exhibits to unlock Academic Archive.','The journey began at the Military Academy, continued at Gafsa, and led to the engineering degree at ESPRIT.']},
  {id:'engineer',name:'DEV-08',zone:'stack',room:'stack',x:12,y:83,color:'#78d9ed',lines:['The lab covers backend frameworks, architecture, data, DevOps and frontend technologies.','Inspect each terminal to discover the tools and techniques used in real projects.']},
  {id:'maintainer',name:'OSS-42',zone:'source',room:'source',x:12,y:83,color:'#8ff8ae',lines:['Open source is about improving the tools everyone uses.','Check the contribution terminals for Symfony, Laravel and PHP merged pull requests.']},
  {id:'host',name:'LINK-06',zone:'contact',room:'contact',x:12,y:83,color:'#99b6ff',lines:['Welcome to the Recruitment Center.','The communication terminal links to email, LinkedIn and GitHub. MK Guide answers common portfolio questions.']},
]
const npcs=npcDefinitions.map(n=>({...n,...(n.room?roomNpcPositions[n.room]:undefined)}))
function nearbyNPC(room:Zone|null,p:Position){
  return npcs.filter(n=>n.room===(room?.id??null)).map(n=>({n,d:Math.hypot((p.x-n.x)*1.4,p.y-n.y)})).filter(v=>v.d<=11).sort((a,b)=>a.d-b.d)[0]?.n
}
function NPCDialogue({npc,onClose}:{npc:NPC;onClose:()=>void}){
  const [line,setLine]=useState(0)
  const [shown,setShown]=useState(0)
  const playerReplies:Record<string,string[]>={navigator:['Where should I start?','How do I explore the city?'],curator:['Which project should I explore first?'],professor:['Tell me about the education journey.'],engineer:['What can I learn at the terminals?'],maintainer:['Where can I see those contributions?'],host:['How do I reach the developer?']}
  const turns=npc.lines.flatMap((text,i)=>i===0?[{speaker:'npc',text}]:[{speaker:'player',text:playerReplies[npc.id]?.[i-1]??'Tell me more.'},{speaker:'npc',text}])
  const turn=turns[line]
  const script=turn.text
  const player=turn.speaker==='player'
  useEffect(()=>{
    setShown(0)
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setShown(script.length);return}
    const timer=window.setInterval(()=>setShown(n=>Math.min(script.length,n+2)),24)
    return()=>window.clearInterval(timer)
  },[script])
  const advance=useCallback(()=>{
    if(shown<script.length){setShown(script.length);return}
    if(line<turns.length-1)setLine(v=>v+1)
    else onClose()
  },[shown,script,line,turns.length,onClose])
  useEffect(()=>{
    const key=(e:globalThis.KeyboardEvent)=>{
      if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
      if(e.key==='Escape'){e.preventDefault();onClose()}
      else if(['e','enter',' '].includes(e.key.toLowerCase())&&!(e.target instanceof HTMLElement&&e.target.closest('button'))){e.preventDefault();advance()}
    }
    window.addEventListener('keydown',key)
    return()=>window.removeEventListener('keydown',key)
  },[advance,onClose])
  return <section className="game-rpg-dialogue" role="dialog" aria-label={'Conversation with '+npc.name} aria-modal="false">
    <div className="game-rpg-speaker" style={{borderColor:npc.color}}><img src={player?"/images/game/robot.svg":"/images/game/npc.svg"} alt=""/><strong style={{color:player?"#a8f6cf":npc.color}}>{player?"MK-26":npc.name}</strong><small>{player?"YOU":"NPC"}</small></div>
    <div className="game-rpg-text"><p aria-hidden="true">{script.slice(0,shown)}{shown<script.length&&<span className="game-dialogue-cursor">▌</span>}</p><span className="sr-only" aria-live="polite">{player?"You":npc.name}: {script}</span><div className="game-dialogue-actions"><small>{line+1} / {turns.length}</small><button type="button" className="game-room-exit" onClick={onClose}>Skip</button><button type="button" className="game-interact" onClick={advance}>{shown<script.length?'Show text':line===turns.length-1?'Finish':'Continue'} <ArrowRight size={15}/></button></div></div>
  </section>
}
const Atmosphere=memo(function Atmosphere({indoors,weather}:{indoors:boolean;weather:boolean}){
  if(!weather)return null
  return <div className={'game-atmosphere'+(indoors?' is-indoor':'')} aria-hidden="true">
    {!indoors&&<><div className="game-rain"/><div className="game-rain game-rain-far"/>{[0,1,2].map(i=><div key={i} className={'game-drone game-drone-'+i}><img src="/images/game/drone.svg" alt=""/><i/></div>)}</>}
    <div className="game-ambient-glow"/>
    {Array.from({length:12},(_,i)=><i className="game-particle" key={i} style={{left:((i*37+11)%96)+'%',top:((i*23+17)%92)+'%',animationDelay:-(i*.7)+'s'}}/>)}
  </div>
})
type Station = { id: string; title: string; logo: string; x: number; y: number }
const rawRoomStations: Record<Zone['id'], Station[]> = {
  profile: [
    {id:'military',title:'Military Academy',logo:'/images/military-academy.jpg',x:20,y:30},
    {id:'gafsa',title:'University of Gafsa',logo:'/images/university-gafsa.svg',x:54,y:19},
    {id:'esprit',title:'ESPRIT Engineering Lab',logo:'/images/esprit.jpg',x:81,y:49},
  ],
  stack: technologyGroups.map((item,i)=>({id:'tech-'+i,title:item.name,logo:'/images/technologies/'+['php','rabbitmq','postgresql','docker','react'][i]+'.svg',x:[20,50,80,29,73][i],y:[25,17,32,68,75][i]})),
  work: projects.map((item,i)=>({id:'project-'+i,title:item.name,logo:item.image ?? '/images/technologies/github.svg',x:[18,50,82,18,82,18,50,82,50,35,65,35][i%12],y:[16,16,16,40,40,65,65,65,40,82,82,40][i%12]})),
  career: experience.map((item,i)=>({id:'career-'+i,title:item.company,logo:item.logo ?? '/images/technologies/git.svg',x:[19,50,81,19,50,81][i],y:[22,16,26,65,53,69][i]})),
  source: ['Symfony','Laravel','PHP'].map((name,i)=>({id:'source-'+i,title:name,logo:'/images/technologies/'+name.toLowerCase()+'.svg',x:[20,51,81][i],y:[30,18,49][i]})),
  contact: [{id:'contact-all',title:'Communication terminal',logo:'/images/technologies/gmail.svg',x:50,y:30},{id:'guide',title:'MK Guide',logo:'/images/game/robot.svg',x:77,y:65}],
}
const roomStations=Object.fromEntries(Object.entries(rawRoomStations).map(([key,items])=>[key,items.map((s,i)=>({...s,...roomAnchors[key as Zone['id']][i]?.approach}))])) as Record<Zone['id'],Station[]>
const stationMarker=(room:Zone,item:Station)=>roomAnchors[room.id][roomStations[room.id].findIndex(s=>s.id===item.id)]?.marker??item
const floorFor=(room:Zone|null)=>room?roomFloors[room.id]:undefined
const roomArt: Record<Zone['id'], string> = {profile:'academy-lobby',stack:'technology-lab',work:'project-museum',career:'career-archive',source:'open-source-hq',contact:'recruitment-center'}
const educationArt: Record<string,string> = {military:'military-hall',gafsa:'gafsa-library',esprit:'esprit-lab'}
const RoomArt=memo(function RoomArt({name,alt,className=''}:{name:string;alt:string;className?:string}) {
  const [failed,setFailed]=useState(false)
  return failed ? null : <img className={'game-room-art '+className} src={'/images/game/'+name+'.webp'} alt={alt} onError={()=>setFailed(true)} draggable={false}/>
})
function obstaclesFor(room:Zone|null):Obstacle[]{
  // Interiors use small solid exhibit footprints; illustrated backgrounds are scenic.
  return room?[]:cityObstacles
}
const roomNames: Record<Zone['id'], string> = {profile:'ACADEMY CAMPUS',stack:'ENGINEERING LAB',work:'EXHIBITION HALL',career:'CAREER ARCHIVE',source:'CONTRIBUTION HQ',contact:'SIGNAL CONTROL'}
const roomDescriptions: Record<Zone['id'], string> = {profile:'Discover the three chapters of my education.',stack:'Explore interactive engineering terminals.',work:'Walk through the exhibits and inspect real projects.',career:'Discover the roles and teams behind my work.',source:'Explore my public open-source contributions.',contact:'Connect directly or speak to the portfolio guide.'}
function nearbyStation(room: Zone, p: Position) {
  return roomStations[room.id].map(s=>({s,d:distance(p,s)})).filter(v=>v.d<=9).sort((a,b)=>a.d-b.d)[0]?.s
}
function StationContent({zone,station,contributions}:{zone:Zone;station:Station|null;contributions:Contribution[]}) {
  if (!station) return <ZoneContent zone={zone}/>
  if(station.id==='guide') return <GameGuide contributions={contributions}/>
  if(zone.id==='profile') {
    const item=education.find(e=>e.logo===station.logo)
    return item ? <><div className="game-academy-portrait"><Picture src={item.logo} alt={item.institution}/><div><small>{item.period}</small><h3>{item.degree}</h3><p>{item.institution}</p></div></div><RoomArt key={station.id} name={educationArt[station.id] ?? 'academy-lobby'} alt={station.title+' — illustrated environment'} className="game-academy-artwork"/><p>Education archive unlocked.</p></> : null
  }
  const i=Number(station.id.split('-').at(-1))
  if(zone.id==='stack') {const item=technologyGroups[i];return <><h3>{item.name}</h3><p>{item.description}</p><div className="game-tech-list">{item.technologies.map(name=><span key={name}><TechnologyIcon name={name}/>{name}</span>)}</div></>}
  if(zone.id==='work') {const item=projects[i];return <><div className="game-exhibit">{item.image&&<Picture src={item.image} alt={item.imageAlt}/>}</div><h3>{item.name}</h3><p>{item.description}</p><p>{item.role}</p><h3>Challenge</h3><p>{item.challenge}</p><h3>Solution</h3><p>{item.solution}</p><h3>Outcome</h3><p>{item.outcome}</p><Link className="game-normal-link" href={'/work/'+item.slug}>Full case study <ArrowUpRight size={16}/></Link></>}
  if(zone.id==='career') {const item=experience[i];return <><h3>{item.company}</h3><small>{item.period}</small><p>{item.role}</p><p>{item.summary}</p><ul>{item.responsibilities.map(r=><li key={r}>{r}</li>)}</ul></>}
  if(zone.id==='source') {
    const contribution=contributions.find(c=>c.key===station.title.toLowerCase())
    return <><TechnologyIcon name={station.title}/><h3>{station.title} contributions</h3>{contribution&&<div className="game-contribution"><strong>{contribution.count} merged PR{contribution.count===1?'':'s'}</strong><small>{contribution.live?'GitHub · refreshed hourly':'November 2026 CV snapshot · live data unavailable'}</small><p>{contribution.detail}</p>{contribution.recent&&<a href={contribution.recent.url} target="_blank" rel="noreferrer">{contribution.recent.title} <ArrowUpRight size={15}/></a>}</div>}<a className="game-normal-link" href={contribution?.searchUrl??site.github} target="_blank" rel="noreferrer">View contributions <ArrowUpRight size={16}/></a></>
  }
  return <ZoneContent zone={zone}/>
}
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

export function PortfolioGame({contributions}:{contributions:Contribution[]}) {
  const [position, setPosition] = useState<Position>(spawn)
  const [visited, setVisited] = useState<Zone['id'][]>([])
  const [active, setActive] = useState<Zone | null>(null)
  const [room,setRoom]=useState<Zone|null>(null)
  const roomRef=useRef<Zone|null>(null)
  const [station,setStation]=useState<Station|null>(null)
  const [npc,setNPC]=useState<NPC|null>(null)
  const [weather,setWeather]=useState(true)
  const [lowPower,setLowPower]=useState(false)
  useEffect(()=>{try{const saved=localStorage.getItem('mk-game-quality');const low=saved?saved==='eco':window.matchMedia('(pointer:coarse)').matches;setLowPower(low);if(low)setWeather(false)}catch{}},[])
  const toggleQuality=()=>{const next=!lowPower;setLowPower(next);if(next)setWeather(false);try{localStorage.setItem('mk-game-quality',next?'eco':'high')}catch{}}
  const [keysFound,setKeysFound]=useState<string[]>([])
  const foundRef=useRef<string[]>([])
  const [vaultUnlocked,setVaultUnlocked]=useState(false)
  const [special,setSpecial]=useState<'inventory'|'vault'|'guide'|null>(null)
  const {enabled:audioEnabled,music,volume,toggle:toggleAudio,toggleMusic,changeVolume,play}=useGameAudio()
  const [collected,setCollected]=useState<string[]>([])
  const [loaded,setLoaded]=useState(false)
  const [joystick,setJoystick]=useState({x:0,y:0})
  const [sprinting,setSprinting]=useState(false)
  const sprint=useRef(false)
  const analog=useRef({x:0,y:0})
  useEffect(()=>{
    try {
      const saved=JSON.parse(localStorage.getItem('mk-game-v4') ?? '{}')
      if(Array.isArray(saved.visited))setVisited(saved.visited.filter((id:unknown)=>zones.some(z=>z.id===id)))
      if(Array.isArray(saved.collected))setCollected(saved.collected.filter((id:unknown)=>typeof id==='string'&&Object.values(roomStations).flat().some(s=>s.id===id)))
      if(Array.isArray(saved.keysFound)){const found=Array.from(new Set<string>(saved.keysFound.filter((id:unknown)=>typeof id==='string'&&shards.some(s=>s.id===id))));foundRef.current=found;setKeysFound(found);setVaultUnlocked(saved.vaultUnlocked===true&&found.length===shards.length)}
    } catch {}
    setLoaded(true)
  },[])
  useEffect(()=>{
    if(loaded)try{localStorage.setItem('mk-game-v4',JSON.stringify({visited,collected,keysFound,vaultUnlocked}))}catch{}
  },[loaded,visited,collected,keysFound,vaultUnlocked])
  const [message, setMessage] = useState('Explore all six zones to unlock the mission.')
  const arenaRef = useRef<HTMLDivElement>(null)
  const worldRef = useRef<HTMLDivElement>(null)
  const route = useRef<Position[]>([])
  const [overview,setOverview]=useState(false)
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
      if (event.key === 'Escape' && !panelRef.current?.open && !introRef.current && !activeRef.current) setExpanded(false)
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [expanded])
  const panelRef = useRef<HTMLDialogElement>(null)
  const held = useRef(new Set<string>())
  const positionRef = useRef<Position>(spawn)
  const target = useRef<Position | null>(null)
  const [moving, setMoving] = useState(false)
  const [phaserReady,setPhaserReady]=useState(false)
  const phaserActive=useRef(false)
  const rendererHeartbeat=useRef(0)
  const joystickPointer=useRef<number|null>(null)
  const simulation=useRef<SimulationFrame|null>(null)
  const worldRatio=useRef(1.73)
  const handleRendererReady=useCallback((ready:boolean)=>{phaserActive.current=ready;rendererHeartbeat.current=performance.now();setPhaserReady(ready)},[])
  const onSimulationFrame=useCallback<SimulationFrame>((now,integrate)=>{
    rendererHeartbeat.current=now
    return phaserActive.current?(simulation.current?.(now,integrate)??positionRef.current):positionRef.current
  },[])
  useEffect(()=>{const el=worldRef.current;if(!el)return;const measure=()=>{if(el.clientHeight)worldRatio.current=el.clientWidth/el.clientHeight};measure();const observer=new ResizeObserver(measure);observer.observe(el);return()=>observer.disconnect()},[])
  const [introOpen,setIntroOpen]=useState(false)
  const introRef=useRef(false)
  const [transition,setTransition]=useState<{title:string;image:string;phase:'in'|'out'}|null>(null)
  const transitionRef=useRef(false)
  const transitionTimers=useRef<number[]>([])
  const [facing, setFacing] = useState(1)
  const activeRef = useRef<Zone | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const near = room ? undefined : nearestZone(position)
  const nearStation = room ? nearbyStation(room,position) : undefined
  const nearNPC=nearbyNPC(room,position)
  const mapPoints=room?roomStations[room.id]:zones
  const xp = visited.length*100 + collected.length*25 + keysFound.length*50 + (vaultUnlocked?250:0)
  const totalStations = Object.values(roomStations).flat().length
  const vaultReady=keysFound.length===shards.length
  const visibleShards=shards.filter(s=>s.room===(room?.id??null)&&!keysFound.includes(s.id))
  const zoom=room?1:overview?1:1.5
  const cameraX=Math.max(0,Math.min((zoom-1)*100,position.x*zoom-50))
  const cameraY=Math.max(0,Math.min((zoom-1)*100,position.y*zoom-50))

  const updatePosition = useCallback((next: Position) => {
    positionRef.current = next
    setPosition(next)
  }, [])

  const stopMotion=useCallback(()=>{
    held.current.clear();target.current=null;route.current=[];joystickPointer.current=null;analog.current={x:0,y:0};setJoystick({x:0,y:0})
    sprint.current=false;setSprinting(false);setMoving(false)
  },[])
  const startIntro=useCallback(()=>{
    if(activeRef.current||transitionRef.current||introRef.current)return
    introRef.current=true;stopMotion();setIntroOpen(true)
  },[stopMotion])
  const finishIntro=useCallback(()=>{
    introRef.current=false;setIntroOpen(false)
    try{sessionStorage.setItem('mk-cinematic-v12','seen')}catch{}
    requestAnimationFrame(()=>arenaRef.current?.focus({preventScroll:true}))
  },[])
  useEffect(()=>{
    let seen=false
    try{seen=sessionStorage.getItem('mk-cinematic-v12')==='seen'}catch{}
    if(!seen)startIntro()
  },[startIntro])
  useEffect(()=>()=>{transitionTimers.current.forEach(timer=>window.clearTimeout(timer));transitionTimers.current=[];transitionRef.current=false},[])
  const changeScene=useCallback((title:string,image:string,commit:()=>void)=>{
    if(transitionRef.current||introRef.current||activeRef.current)return
    stopMotion()
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){commit();requestAnimationFrame(()=>arenaRef.current?.focus({preventScroll:true}));return}
    transitionRef.current=true
    setTransition({title,image,phase:'in'})
    const mid=window.setTimeout(()=>{
      commit()
      setTransition({title,image,phase:'out'})
    },260)
    const end=window.setTimeout(()=>{
      transitionRef.current=false;transitionTimers.current=[];setTransition(null)
      requestAnimationFrame(()=>arenaRef.current?.focus({preventScroll:true}))
    },800)
    transitionTimers.current=[mid,end]
  },[stopMotion])

  const collect=useCallback((item:Shard)=>{
    if(!loaded||activeRef.current||transitionRef.current||introRef.current||item.room!==(roomRef.current?.id??null)||distance(positionRef.current,item)>8||foundRef.current.includes(item.id))return
    const next=[...foundRef.current,item.id];foundRef.current=next;setKeysFound(next);play('collect')
    setMessage(item.name+' recovered! +50 XP'+(next.length===shards.length?' — the secret vault is now accessible in the northeast of the city.':''))
  },[loaded,play])
  useEffect(()=>{
    if(!loaded||active||introOpen||transition)return
    for(const item of shards)if(item.room===(room?.id??null)&&distance(position,item)<=5)collect(item)
  },[position,room,active,loaded,collect,introOpen,transition])

  const openSpecial=useCallback((kind:'inventory'|'vault'|'guide')=>{
    if(activeRef.current||transitionRef.current||introRef.current)return
    if(kind==='vault'&&(roomRef.current||distance(positionRef.current,vaultPosition)>12)){setMessage('Approach the secret vault in the northeast of the city.');return}
    if(kind==='vault'&&foundRef.current.length!==shards.length){setMessage('The vault is locked. Recover all six data keys first.');return}
    held.current.clear();target.current=null;route.current=[];joystickPointer.current=null;analog.current={x:0,y:0};setJoystick({x:0,y:0})
    sprint.current=false;setSprinting(false);setMoving(false)
    opener.current=document.activeElement instanceof HTMLElement?document.activeElement:null
    activeRef.current=zones[0];setActive(zones[0]);setSpecial(kind);setNPC(null);setStation(null)
    if(kind==='vault'){setVaultUnlocked(true);play('unlock')}else play('click')
  },[play])

  const enter = useCallback((zone: Zone) => {
    if (activeRef.current||transitionRef.current||introRef.current) return
    changeScene(zone.name,'/images/game/'+roomArt[zone.id]+'.webp',()=>{
      roomRef.current=zone;setRoom(zone)
      updatePosition(roomSpawns[zone.id])
      setVisited(previous => previous.includes(zone.id) ? previous : [...previous, zone.id])
      setMessage(roomDescriptions[zone.id]);play('enter')
    })
  }, [updatePosition,play,changeScene])

  const exitRoom=useCallback(()=>{
    const last=roomRef.current
    if(!last||activeRef.current||transitionRef.current||introRef.current)return
    changeScene('Night City','/images/game/arena-v3.svg',()=>{
      roomRef.current=null;setRoom(null);updatePosition({x:last.x,y:last.y})
      setMessage('Returned to Night City.');play('enter')
    })
  },[updatePosition,play,changeScene])

  const inspect=useCallback((item:Station)=>{
    const current=roomRef.current
    if(!current||activeRef.current||transitionRef.current||introRef.current)return
    held.current.clear();target.current=null;route.current=[];joystickPointer.current=null;analog.current={x:0,y:0};setJoystick({x:0,y:0})
    sprint.current=false;setSprinting(false);setMoving(false);opener.current=document.activeElement instanceof HTMLElement?document.activeElement:null
    activeRef.current=current;setActive(current);setStation(item)
    setCollected(previous=>previous.includes(item.id)?previous:[...previous,item.id])
    setMessage(item.title+' discovered.');play('inspect')
  },[updatePosition,play])

  const talk=useCallback((person:NPC)=>{
    if(activeRef.current||transitionRef.current||introRef.current)return
    const zone=zones.find(z=>z.id===person.zone)
    if(!zone)return
    held.current.clear();target.current=null;route.current=[];joystickPointer.current=null;analog.current={x:0,y:0};setJoystick({x:0,y:0})
    sprint.current=false;setSprinting(false);setMoving(false)
    opener.current=document.activeElement instanceof HTMLElement?document.activeElement:null
    activeRef.current=zone;setActive(zone);setNPC(person);setStation(null);play('talk')
    requestAnimationFrame(()=>arenaRef.current?.focus({preventScroll:true}))
  },[play])

  const close = useCallback(() => {
    panelRef.current?.close()
    activeRef.current = null
    setActive(null);setStation(null);setNPC(null);setSpecial(null)
    requestAnimationFrame(() => {
      const el = opener.current
      if (el?.isConnected && el !== document.body) el.focus({ preventScroll: true })
      else arenaRef.current?.focus({ preventScroll: true })
    })
  }, [])

  const interact = useCallback(() => {
    if (activeRef.current||transitionRef.current||introRef.current) return
    const current=roomRef.current
    const itemKey=shards.find(s=>s.room===(current?.id??null)&&!foundRef.current.includes(s.id)&&distance(positionRef.current,s)<=8)
    if(itemKey){collect(itemKey);return}
    if(!current&&distance(positionRef.current,vaultPosition)<=12){openSpecial('vault');return}
    const person=nearbyNPC(current,positionRef.current)
    if(person){talk(person);return}
    if(current){
      const item=nearbyStation(current,positionRef.current)
      if(item)inspect(item)
      else if(distance(positionRef.current,roomSpawns[current.id])<=9)exitRoom()
      else setMessage('Move closer to an exhibit or return to the exit.')
      return
    }
    const zone=nearestZone(positionRef.current)
    if(zone)enter(zone)
    else setMessage('Move closer to a building, or select a portal.')
  }, [enter,inspect,exitRoom,talk,collect,openSpecial])

  useEffect(() => {
    if (!active || npc) return
    const dialog = panelRef.current
    if (!dialog) return
    dialog.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
    }
  }, [active,npc])

  useEffect(() => {
    const keys: Record<string, string> = { arrowup:'up', w:'up', z:'up', arrowdown:'down', s:'down', arrowleft:'left', a:'left', q:'left', arrowright:'right', d:'right' }
    function down(event: globalThis.KeyboardEvent) {
      if (activeRef.current || transitionRef.current || introRef.current || event.ctrlKey || event.metaKey || event.altKey) return
      const el = event.target
      if (el instanceof HTMLElement && (el.isContentEditable || ['INPUT','TEXTAREA','SELECT'].includes(el.tagName))) return
      if(event.key==='Shift'){sprint.current=true;setSprinting(true);return}
      const k = event.key.toLowerCase()
      if(k==='i'){event.preventDefault();if(!event.repeat)openSpecial('inventory');return}
      if (keys[k]) {
        event.preventDefault()
        target.current=null;route.current=[]
        held.current.add('key:' + k + ':' + keys[k])
      } else if (k === 'e' || ((k === 'enter' || k === ' ') && !(el instanceof HTMLElement && el.closest('button,a')))) {
        event.preventDefault()
        if (!event.repeat) interact()
      }
    }
    function up(event: globalThis.KeyboardEvent) {
      if(event.key==='Shift'){sprint.current=false;setSprinting(false)}
      const k = event.key.toLowerCase()
      if (keys[k]) held.current.delete('key:' + k + ':' + keys[k])
    }
    function clear() { rendererHeartbeat.current=performance.now();sprint.current=false;setSprinting(false);held.current.clear(); target.current=null;route.current=[];joystickPointer.current=null;analog.current={x:0,y:0};setJoystick({x:0,y:0});setMoving(false) }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', clear)
    document.addEventListener('visibilitychange', clear)
    let frame = 0
    let last = 0
    let accumulator=0
    let wasMoving=false
    let lastFacing=0
    function tick(now:number,integrate?:MotionIntegrator):Position {
      const elapsed=last?Math.max(0,(now-last)/1000):0
      last=now
      if(document.hidden||activeRef.current||transitionRef.current||introRef.current){
        accumulator=0;if(wasMoving){wasMoving=false;setMoving(false)}
        return positionRef.current
      }
      const timing=fixedSteps(accumulator,elapsed);accumulator=timing.remainder
      if(!timing.count)return positionRef.current
      const directions=[...held.current].map(key=>key.split(':').at(-1))
      const inputX=Number(directions.includes('right'))-Number(directions.includes('left'))
      const inputY=Number(directions.includes('down'))-Number(directions.includes('up'))
      let p=positionRef.current
      let moved=false
      const ratio=worldRatio.current
      const current=roomRef.current
      const obstacles=obstaclesFor(current),floor=floorFor(current)
      for(let i=0;i<timing.count;i++){
        let dx=inputX,dy=inputY
        if(!dx&&!dy){dx=analog.current.x;dy=analog.current.y}
        if(!dx&&!dy&&target.current){
          let t=target.current
          if(Math.hypot((t.x-p.x)*ratio,t.y-p.y)<.35){target.current=route.current.shift()??null;t=target.current??p}
          dx=(t.x-p.x)*ratio;dy=t.y-p.y
        }
        const length=Math.hypot(dx,dy)
        if(length<.0001)continue
        const step=Math.min((current?40:34)*(sprint.current?1.65:1)*FIXED_STEP*(target.current?1:Math.min(1,length)),target.current?length:Infinity)
        if(dx){const nextFacing=dx<0?-1:1;if(nextFacing!==lastFacing){lastFacing=nextFacing;setFacing(nextFacing)}}
        const delta={x:dx/length*step/ratio,y:dy/length*step}
        // Arcade Physics integrates the requested motion; the authored polygon
        // solver then constrains the result to the actual illustrated floor.
        const proposed=integrate?integrate(p,delta,FIXED_STEP):{x:p.x+delta.x,y:p.y+delta.y}
        const next=slide(p,{x:proposed.x-p.x,y:proposed.y-p.y},obstacles,floor)
        if(target.current&&next.x===p.x&&next.y===p.y){target.current=null;route.current=[]}
        if(next.x!==p.x||next.y!==p.y){moved=true;p=next}
      }
      if(moved)updatePosition(p)
      if(moved!==wasMoving){wasMoving=moved;setMoving(moved)}
      return p
    }
    simulation.current=tick
    function fallback(now:number){
      if(phaserActive.current&&!document.hidden&&now-rendererHeartbeat.current>750){
        phaserActive.current=false;setPhaserReady(false);setMessage('Classic renderer active — gameplay preserved.')
      }
      if(!phaserActive.current)tick(now)
      frame=requestAnimationFrame(fallback)
    }
    frame=requestAnimationFrame(fallback)
    return () => {
      cancelAnimationFrame(frame)
      if(simulation.current===tick)simulation.current=null
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', clear)
      document.removeEventListener('visibilitychange', clear)
      held.current.clear()
    }
  }, [interact, updatePosition,openSpecial])

  function padDown(event: PointerEvent<HTMLButtonElement>, direction: string) {
    if (event.button !== 0 || activeRef.current || transitionRef.current || introRef.current) return
    event.preventDefault()
    target.current=null;route.current=[]
    event.currentTarget.setPointerCapture(event.pointerId)
    held.current.add('touch:' + event.pointerId + ':' + direction)
  }

  function padUp(event: PointerEvent<HTMLButtonElement>, direction: string) {
    held.current.delete('touch:' + event.pointerId + ':' + direction)
  }

  function step(direction: string) {
    if (activeRef.current||transitionRef.current||introRef.current) return
    target.current=null;route.current=[]
    const p = positionRef.current
    const delta={x:direction==='right'?1:direction==='left'?-1:0,y:direction==='down'?1:direction==='up'?-1:0}
    let next=p;for(let i=0;i<4;i++)next=slide(next,delta,obstaclesFor(roomRef.current),floorFor(roomRef.current));updatePosition(next)
  }

  function walkTo(event: PointerEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest('button,.game-rpg-dialogue')) return
    if (!event.isPrimary || event.button !== 0 || activeRef.current || transitionRef.current || introRef.current) return
    const rect = worldRef.current?.getBoundingClientRect()
    if(!rect||!rect.width||!rect.height)return
    const destination={x:(event.clientX-rect.left)/rect.width*100,y:(event.clientY-rect.top)/rect.height*100}
    route.current=findPath(positionRef.current,destination,obstaclesFor(roomRef.current),floorFor(roomRef.current))
    target.current=route.current.shift()??null
    if(!target.current)setMessage('That spot is blocked. Choose a clear path.')
    arenaRef.current?.focus({ preventScroll: true })
  }

  function reset() {
    if(activeRef.current||transitionRef.current||introRef.current)return
    stopMotion()
    held.current.clear()
    target.current=null;route.current=[]
    foundRef.current=[];setKeysFound([]);setVaultUnlocked(false);setSpecial(null);setVisited([]); setCollected([]); roomRef.current=null;setRoom(null);updatePosition(spawn); setActive(null); setMoving(false); setMessage('Mission restarted. Explore all six zones.')
    arenaRef.current?.focus({ preventScroll: true })
  }

  function joystickMove(event:PointerEvent<HTMLDivElement>){
    if(transitionRef.current||introRef.current||activeRef.current||joystickPointer.current!==event.pointerId||!event.currentTarget.hasPointerCapture(event.pointerId))return
    const r=event.currentTarget.getBoundingClientRect(),dx=(event.clientX-r.left-r.width/2)/(r.width*.34),dy=(event.clientY-r.top-r.height/2)/(r.height*.34)
    const length=Math.max(1,Math.hypot(dx,dy));const next={x:dx/length,y:dy/length}
    analog.current=Math.hypot(next.x,next.y)<.15?{x:0,y:0}:next
    setJoystick(next)
  }
  function joystickStart(event:PointerEvent<HTMLDivElement>){
    if(event.button!==0||joystickPointer.current!==null||transitionRef.current||introRef.current||activeRef.current)return
    event.preventDefault();target.current=null;route.current=[];joystickPointer.current=event.pointerId;event.currentTarget.setPointerCapture(event.pointerId);joystickMove(event)
  }
  function joystickEnd(event:PointerEvent<HTMLDivElement>){if(joystickPointer.current!==event.pointerId)return;joystickPointer.current=null;analog.current={x:0,y:0};setJoystick({x:0,y:0})}

  return <main className={'game-mode' + (immersive ? ' game-immersive' : '') + (expanded ? ' game-expanded' : '') + (lowPower?' game-eco':'')} ref={gameRef} id="top">
    <header className="game-top"><Link href="/" className="game-brand">MK<span>/</span>26 <small>GAME MODE</small></Link><div className="game-top-actions"><Link href="/game/recruiter" className="game-fullscreen game-recruiter-link" aria-label="Recruiter speedrun"><ArrowUpRight size={17}/><span>RECRUITER SPEEDRUN</span></Link><button type="button" className="game-fullscreen game-replay-intro" onClick={startIntro} aria-label="Replay game introduction"><Gamepad2 size={17}/><span>INTRO</span></button><button type="button" className="game-fullscreen" onClick={toggleFullscreen} aria-pressed={immersive} aria-label={immersive ? 'Exit fullscreen' : 'Enter fullscreen'}>{immersive ? <Minimize size={19}/> : <Maximize size={19}/>}<span>{immersive ? 'EXIT FULLSCREEN' : 'FULLSCREEN'}</span></button><Link href="/" className="game-exit"><ArrowLeft size={20}/> NORMAL MODE</Link></div></header>
    <div className="game-shell">
      <section className="game-title"><div><p className="game-kicker"><Gamepad2 size={18}/> PORTFOLIO QUEST / {phaserReady?'PHASER':'CLASSIC'}</p><h1>Digital <span>District.</span></h1><p>Explore my world. Discover what I build. Unlock all six zones.</p></div><div className="game-score"><Picture src="/images/game/energy.svg" /><div><small>LEVEL {1+Math.floor(xp/150)} / DISCOVERY ENERGY</small><strong>{xp} XP</strong><progress max={600+totalStations*25+shards.length*50+250} value={xp} aria-label="Total mission experience" /></div></div></section>
      <div className="game-layout">
        <section className="game-world" aria-label="Portfolio game">
          <div className="game-map-heading"><span><i/> {room?roomNames[room.id]:'NIGHT CITY'}</span><span>{room?roomStations[room.id].filter(s=>collected.includes(s.id)).length+' / '+roomStations[room.id].length+' EXHIBITS':visited.length+' / 6 DISTRICTS'} · {xp} XP</span><button type="button" className="game-room-exit" onClick={()=>openSpecial('guide')}>ASK GUIDE</button><button type="button" className="game-room-exit" aria-pressed={audioEnabled} onClick={()=>void toggleAudio()}>{audioEnabled?'SOUND ON':'SOUND OFF'}</button><button type="button" className="game-room-exit" onClick={()=>openSpecial('inventory')}>BAG {keysFound.length}/6</button><button type="button" className="game-room-exit" aria-pressed={lowPower} onClick={toggleQuality}>{lowPower?'ECO MODE':'HIGH QUALITY'}</button><button type="button" className="game-room-exit" aria-pressed={weather&&!lowPower} disabled={lowPower} onClick={()=>setWeather(v=>!v)}>{lowPower?'FX ECO':weather?'FX ON':'FX OFF'}</button><button type="button" className="game-room-exit" aria-pressed={overview} onClick={()=>setOverview(v=>!v)}>{overview?'FOLLOW':'OVERVIEW'}</button>{room&&<select aria-label="Choose a room exhibit" className="game-room-directory" value="" onChange={e=>{const item=roomStations[room.id].find(s=>s.id===e.target.value);if(item)inspect(item)}}><option value="">EXHIBITS</option>{roomStations[room.id].map(item=><option key={item.id} value={item.id}>{item.title}{collected.includes(item.id)?" ✓":""}</option>)}</select>}{room&&<button className="game-room-exit" onClick={exitRoom}><ArrowLeft size={14}/> CITY</button>}</div>
          <div className={'game-arena'+(room?' game-interior game-room-'+room.id:'')} ref={arenaRef} tabIndex={0} aria-label="Game arena. Hold arrow keys or WASD to move, E to enter a nearby zone. Tap the floor to walk." onPointerDown={walkTo}>
            <div className={'game-world-layer'+(room?' game-world-room':' game-world-city')+(phaserReady?' game-phaser-active':'')} ref={worldRef} style={{width:zoom*100+'%',height:zoom*100+'%',left:-cameraX+'%',top:-cameraY+'%'}}>
            <PhaserWorld position={position} moving={moving} facing={facing} room={room?.id??null} onReady={handleRendererReady} onFrame={onSimulationFrame} lowPower={lowPower}/>
            {room ? <><RoomArt key={room.id} name={roomArt[room.id]} alt="" className="game-interior-background"/><div className="game-room-shade" aria-hidden="true"/><div className="game-room-title" aria-hidden="true">{roomNames[room.id]}</div>{roomStations[room.id].map(item=><button type="button" key={item.id} className={'game-station'+(collected.includes(item.id)?' is-discovered':'')+(nearStation?.id===item.id?' is-near':'')} style={{left:stationMarker(room,item).x+'%',top:stationMarker(room,item).y+'%'}} title={item.title} aria-label={item.title} onClick={()=>inspect(item)}><Picture src={item.logo}/><strong>{item.title}</strong>{collected.includes(item.id)&&<Check size={14}/>}</button>)}<button className="game-exit-door" style={{left:roomSpawns[room.id].x+'%'}} onClick={exitRoom}><ArrowLeft size={15}/> CITY EXIT</button></> : <><div className="game-spawn" style={{left:spawn.x+'%',top:spawn.y+'%'}} aria-hidden="true"><span>MK / 26</span><small>SPAWN</small></div>{zones.map(zone => <button type="button" key={zone.id} data-zone={zone.id} className={'game-portal' + (visited.includes(zone.id) ? ' is-discovered' : '') + (near?.id === zone.id ? ' is-near' : '')} style={{left:zone.x+'%',top:zone.y+'%'}} onClick={() => enter(zone)} aria-label={zone.name + ', ' + zone.category + (visited.includes(zone.id) ? ', discovered' : '')}><span className="game-portal-symbol">{visited.includes(zone.id) ? <Check size={16}/> : zone.icon}</span><span className="game-portal-art" aria-hidden="true"><TechnologyIcon name={({profile:"PHP",stack:"Symfony",work:"Laravel",career:"Git",source:"GitHub",contact:"Gmail"})[zone.id]} /></span><strong>{zone.name}</strong></button>)}</>}
            {visibleShards.map(item=><button type="button" key={item.id} className="game-shard" style={{left:item.x+'%',top:item.y+'%',color:item.color}} onClick={()=>{if(distance(positionRef.current,item)<=8)collect(item);else{route.current=findPath(positionRef.current,item,obstaclesFor(roomRef.current),floorFor(roomRef.current));target.current=route.current.shift()??null;if(!target.current)setMessage('Approach the data key from another direction.')}}} aria-label={'Recover '+item.name}><img src="/images/game/data-shard.svg" alt="" draggable={false}/><span>DATA KEY</span></button>)}
            {!room&&<button type="button" className={'game-secret-vault'+(vaultReady?' is-ready':'')} style={{left:vaultPosition.x+'%',top:vaultPosition.y+'%'}} onClick={()=>{if(distance(positionRef.current,vaultPosition)<=12)openSpecial('vault');else{route.current=findPath(positionRef.current,vaultPosition,obstaclesFor(null));target.current=route.current.shift()??null;setMessage(vaultReady?'Approach the vault and press E.':'Secret vault — six data keys required.')}}} aria-label="Secret vault"><img src="/images/game/secret-vault.svg" alt=""/><strong>{vaultUnlocked?'VAULT OPEN':vaultReady?'VAULT READY':'LOCKED VAULT'}</strong></button>}
            <Atmosphere indoors={!!room} weather={weather&&!lowPower}/>
            {npcs.filter(n=>n.room===(room?.id??null)).map(person=><button type="button" key={person.id} className={'game-npc'+(nearNPC?.id===person.id?' is-near':'')} style={{left:person.x+'%',top:person.y+'%',color:person.color}} onClick={()=>talk(person)} aria-label={'Talk to '+person.name}><span className="game-npc-marker">…</span><img src="/images/game/npc.svg" alt="" draggable={false}/><strong>{person.name}</strong></button>)}
            <div className={'game-player' + (moving ? ' is-walking' : '')} style={{left:position.x+'%',top:position.y+'%'}} aria-hidden="true"><div className="game-player-sprite" style={{transform: 'scaleX(' + facing + ')'}}><Picture src="/images/game/robot.svg" /></div><span>YOU</span></div>
            </div>
            {transition&&<div className={'game-scene-transition phase-'+transition.phase} role="status" aria-label={'Entering '+transition.title}><div className="game-scene-transition-image" style={{backgroundImage:'url('+transition.image+')'}}/><div className="game-scene-transition-grid"/><div className="game-scene-transition-caption"><small>ESTABLISHING CONNECTION</small><strong>{transition.title}</strong><span>ACCESS GRANTED</span></div></div>}
            {npc&&<NPCDialogue key={npc.id} npc={npc} onClose={close}/>}
            <div className="game-minimap" aria-hidden="true"><span>{room?'ROOM':'CITY'}</span>{mapPoints.map(p=><i key={p.id} style={{left:p.x+'%',top:p.y+'%'}}/>)}<em style={{left:cameraX/zoom+'%',top:cameraY/zoom+'%',width:100/zoom+'%',height:100/zoom+'%'}}/><b style={{left:position.x+'%',top:position.y+'%'}}/></div>
          </div>
          <div className="game-controls"><div className="game-joystick" aria-label="Touch joystick" onPointerDown={joystickStart} onPointerMove={joystickMove} onPointerUp={joystickEnd} onPointerCancel={joystickEnd} onLostPointerCapture={joystickEnd}><span style={{transform:'translate('+joystick.x*25+'px,'+joystick.y*25+'px)'}}/></div><div className="game-dpad" aria-label="Movement controls">{([{dir:'up',Icon:ArrowUp},{dir:'left',Icon:ArrowLeft},{dir:'down',Icon:ArrowDown},{dir:'right',Icon:ArrowRight}] as const).map(({dir,Icon})=><button type="button" key={dir} className={'game-pad-'+dir} onPointerDown={event=>padDown(event,dir)} onPointerUp={event=>padUp(event,dir)} onPointerCancel={event=>padUp(event,dir)} onLostPointerCapture={event=>padUp(event,dir)} onClick={event=>{if(event.detail===0)step(dir)}} aria-label={'Move '+dir}><Icon/></button>)}</div><button className="game-interact" onClick={interact}>{room?'E / INTERACT':'E / ENTER ZONE'}</button><button type="button" className={'game-interact game-sprint'+(sprinting?' is-active':'')} aria-pressed={sprinting} onPointerDown={event=>{if(activeRef.current||introRef.current||transitionRef.current||event.button!==0)return;event.preventDefault();event.currentTarget.setPointerCapture(event.pointerId);sprint.current=true;setSprinting(true)}} onPointerUp={()=>{sprint.current=false;setSprinting(false)}} onPointerCancel={()=>{sprint.current=false;setSprinting(false)}} onLostPointerCapture={()=>{sprint.current=false;setSprinting(false)}} onClick={event=>{if(event.detail===0){sprint.current=!sprint.current;setSprinting(sprint.current)}}}>SHIFT / SPRINT</button><p>WASD / ZQSD · E interact · I inventory · Shift sprint</p></div>
          <p className="game-message" role="status">{nearNPC?'Talk to '+nearNPC.name+' — press E or tap.':room ? (nearStation?'Nearby: '+nearStation.title+' — press E or tap.':message) : visited.length===6&&collected.length===totalStations?'MISSION COMPLETE — All exhibits discovered!':near?'Nearby: '+near.name+' — press E or tap.':message}</p>
        </section>
        <aside className="game-quests"><p className="game-kicker">MISSION LOG</p><h2>Explore the district.</h2><p>{visited.length} of 6 zones · {collected.length} of {totalStations} exhibits · Level {1+Math.floor(xp/150)}</p><div className="game-secret-status"><small>SECRET MISSION / DATA RECOVERY</small><strong>{keysFound.length} / 6 keys</strong><progress value={keysFound.length} max={6}/><button className="game-room-exit" onClick={()=>openSpecial('inventory')}>Inventory & hints</button></div><div className="game-achievements"><span className={vaultUnlocked?'earned':''}>VAULT ARCHITECT</span><span className={roomStations.profile.every(s=>collected.includes(s.id))?'earned':''}>ACADEMIC ARCHIVE</span><span className={visited.length===6?'earned':''}>CITY EXPLORER</span><span className={collected.length===totalStations?'earned':''}>COMPLETIONIST</span></div>{zones.map(zone => <button key={zone.id} onClick={()=>enter(zone)} className={'game-quest' + (visited.includes(zone.id) ? ' is-discovered' : '')}><span>{visited.includes(zone.id) ? <Check size={15}/> : zone.icon}</span><div><strong>{zone.name}</strong><small>{zone.category}</small></div><ArrowRight size={16}/></button>)}<button className="game-reset" onClick={reset}><RotateCcw size={16}/> Restart mission</button></aside>
      </div>
      {active && !npc && <dialog className="game-panel game-dialog" ref={panelRef} onCancel={event=>{event.preventDefault();close()}} aria-labelledby="game-zone-title" onClick={event=>{if(event.target===event.currentTarget){const r=event.currentTarget.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close()}}}><div className="game-panel-heading"><div><p className="game-kicker">{special==='guide'?'KNOWLEDGE TERMINAL':special?'SECRET MISSION':'ZONE '+active.icon+' / EXHIBIT'}</p><h2 id="game-zone-title">{special==='guide'?'MK Guide':special==='inventory'?'Inventory & mission log':special==='vault'?'Secret vault unlocked':station?.title??active.name}</h2><p>{special==='guide'?'Ask about the portfolio':special?'Night City / Data Recovery':active.category}</p></div><button autoFocus className="game-close" onClick={close} aria-label="Close zone"><X size={24}/></button></div><div className="game-dialog-body">{special==='guide'?<GameGuide contributions={contributions}/>:special==='inventory'?<><p>Recover the six data keys hidden across Night City, then unlock the secret vault in the northeast. Each key earns 50 XP.</p><div className="game-inventory">{shards.map(item=><article key={item.id} className={keysFound.includes(item.id)?'is-found':''}><img src="/images/game/data-shard.svg" alt=""/><div><h3>{keysFound.includes(item.id)?item.name:'Unrecovered key'}</h3><p>{keysFound.includes(item.id)?'Recovered · +50 XP':item.hint}</p></div>{keysFound.includes(item.id)&&<Check size={18}/>}</article>)}</div><h3>Audio settings</h3><div className="game-audio-settings"><button className="game-interact" aria-pressed={audioEnabled} onClick={()=>void toggleAudio()}>{audioEnabled?'Mute sound':'Enable sound'}</button><button className="game-interact" aria-pressed={music} onClick={toggleMusic}>{music?'Music on':'Music off'}</button><label>Volume <input type="range" min={0} max={1} step={.05} value={volume} onChange={e=>changeVolume(Number(e.target.value))}/></label></div></>:special==='vault'?<div className="game-vault-reward"><img src="/images/game/secret-vault.svg" alt=""/><p className="game-kicker">ACHIEVEMENT UNLOCKED</p><h3>Vault Architect</h3><p>All six data keys recovered. You have unlocked the secret archive and earned 250 bonus XP.</p><p>Engineering is the art of connecting knowledge, people and systems. Thank you for exploring my world.</p><Link className="game-normal-link" href="/contact">Connect with me <ArrowUpRight size={16}/></Link></div>:<StationContent zone={active} station={station} contributions={contributions}/>}</div><div className="game-panel-footer"><button onClick={close} className="game-interact"><ArrowLeft size={17}/> {room?'Back to room':'Back to city'}</button>{!special&&<Link className="game-normal-link" href={active.href}>View normal page <ArrowUpRight size={17}/></Link>}</div></dialog>}
      <footer className="game-footer"><span>MK/26 · PORTFOLIO QUEST</span><Link href="/" className="game-exit"><ArrowLeft size={18}/> BACK TO NORMAL MODE</Link></footer>
    </div>
    {introOpen&&<GameIntro onStart={finishIntro}/>}
  </main>
}
