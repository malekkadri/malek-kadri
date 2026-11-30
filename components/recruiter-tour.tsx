'use client'

import { useState,useEffect,useRef } from 'react'
import Link from 'next/link'
import { ArrowLeft,ArrowRight,ArrowUpRight,Check,Gamepad2,Clock,Briefcase,Code,GraduationCap,GitBranch,Mail } from 'lucide-react'
import { site } from '@/lib/site'
import { education } from '@/lib/education'
import { experience } from '@/lib/experience'
import { projects } from '@/lib/projects'
import type { Contribution } from '@/lib/github-contributions'
import './recruiter-tour.css'

const stops=[
  {id:'profile',label:'Profile',title:'Backend & open source',seconds:15,Icon:Code},
  {id:'project',label:'Architecture',title:'Prisme CRM',seconds:25,Icon:Briefcase},
  {id:'career',label:'Career',title:'Professional experience',seconds:20,Icon:Briefcase},
  {id:'source',label:'Open source',title:'Public contributions',seconds:15,Icon:GitBranch},
  {id:'contact',label:'Connect',title:'Education & contact',seconds:15,Icon:GraduationCap},
] as const
const prisme=projects.find(p=>p.slug==='prisme-crm')
const menzzo=projects.find(p=>p.slug==='menzzo')

function StopContent({id,contributions}:{id:typeof stops[number]['id'];contributions:Contribution[]}){
  if(id==='profile')return <div className="recruiter-profile"><img src="/images/profile-image-cv-v2.png" alt={site.name}/><div><h2>{site.name}</h2><p>{site.title}</p><p>{site.location}</p><div className="recruiter-tags">{['PHP','Symfony','Laravel','PostgreSQL','Redis','REST APIs','Docker','CI/CD'].map(t=><span key={t}>{t}</span>)}</div><p>Secure business platforms, backend services, integration workflows, testing and open-source contributions.</p><Link href="/expertise">Technical expertise <ArrowUpRight size={16}/></Link></div></div>
  if(id==='project')return <>{prisme&&<article className="recruiter-project">{prisme.image&&<img src={prisme.image} alt={prisme.imageAlt}/>}<h3>{prisme.name}</h3><p>{prisme.description}</p><p>{prisme.role}</p><div className="recruiter-tags">{prisme.stack.map(t=><span key={t}>{t}</span>)}</div><h3>Architecture & security</h3><p>{prisme.solution}</p><h3>Outcome</h3><p>{prisme.outcome}</p><Link href={'/work/'+prisme.slug}>Full case study <ArrowUpRight size={16}/></Link></article>}{menzzo&&<article className="recruiter-record"><div><h3>{menzzo.name}</h3><p>{menzzo.description}</p><Link href={'/work/'+menzzo.slug}>Case study <ArrowUpRight size={16}/></Link></div></article>}</>
  if(id==='career')return <>{experience.map(e=><article className="recruiter-record" key={e.slug}>{e.logo&&<img src={e.logo} alt=""/>}<div><small>{e.period}</small><h3>{e.company} — {e.role}</h3><p>{e.summary}</p></div></article>)}<Link href="/experience">Full career timeline <ArrowUpRight size={16}/></Link></>
  if(id==='source')return <><p>Explore public contribution links and the portfolio's GitHub statistics.</p><div className="recruiter-stats">{contributions.map(c=><article key={c.key}><small>{c.label} · {c.detail}</small><strong>{c.count}</strong><p>Merged pull requests</p><small>{c.live?'GitHub data · cached up to 1 hour':'Nov. 2026 CV snapshot'}</small><a href={c.searchUrl} target="_blank" rel="noreferrer">View merged PRs <ArrowUpRight size={15}/></a></article>)}</div><a href={site.github} target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={16}/></a></>
  return <>{education.map(e=><article className="recruiter-record" key={e.institution}><img src={e.logo} alt=""/><div><small>{e.period}</small><h3>{e.degree}</h3><p>{e.institution}</p></div></article>)}<div className="recruiter-contact"><a href={'mailto:'+site.email}><Mail size={17}/> Email directly</a><Link href="/contact">Contact page</Link><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16}/></a><a href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a></div></>
}

export function RecruiterTour({contributions}:{contributions:Contribution[]}){
  const [step,setStep]=useState(0)
  const [seen,setSeen]=useState<number[]>([0])
  const [done,setDone]=useState(false)
  const heading=useRef<HTMLHeadingElement>(null)
  const current=stops[step]
  const [elapsed,setElapsed]=useState(0)
  const started=useRef<number|null>(null)
  useEffect(()=>{
    if(started.current===null)started.current=performance.now()
    if(done)return
    const tick=()=>setElapsed(Math.floor((performance.now()-(started.current??performance.now()))/1000))
    const interval=window.setInterval(tick,1000);return()=>window.clearInterval(interval)
  },[done])
  function go(index:number){
    if(index<0||index>=stops.length)return
    setDone(false);setStep(index);setSeen(s=>s.includes(index)?s:[...s,index])
    requestAnimationFrame(()=>heading.current?.focus())
  }
  function restart(){started.current=performance.now();setElapsed(0);setSeen([0]);setStep(0);setDone(false);requestAnimationFrame(()=>heading.current?.focus())}
  function finish(){setElapsed(Math.floor((performance.now()-(started.current??performance.now()))/1000));setDone(true);requestAnimationFrame(()=>heading.current?.focus())}
  useEffect(()=>{
    const onKey=(e:KeyboardEvent)=>{if(e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||e.repeat||done)return;const target=e.target;if(target instanceof HTMLElement&&target.closest('input,textarea,select,[contenteditable=true]'))return;if(e.key==='ArrowLeft'&&step>0){e.preventDefault();go(step-1)}else if(e.key==='ArrowRight'&&step<stops.length-1){e.preventDefault();go(step+1)}}
    window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)
  },[step,done])
  return <main className="recruiter-tour">
    <header className="recruiter-top"><Link href="/" className="recruiter-brand">MK<span>/</span>26</Link><div><Link href="/game"><Gamepad2 size={17}/> Full game</Link><Link href="/">Normal mode</Link></div></header>
    <div className="recruiter-shell">
      <p className="recruiter-kicker">PORTFOLIO QUEST / RECRUITER SPEEDRUN</p>
      <h1>90-second <span>portfolio tour.</span></h1>
      <p className="recruiter-lead">Five curated stops. Review the evidence at your own pace — no game controls, downloads or time limit. Use the arrow keys or the navigation buttons.</p>
      <div className="recruiter-progress"><span><Clock size={16}/> {Math.floor(elapsed/60)}:{String(elapsed%60).padStart(2,'0')} elapsed</span><span>{seen.length}/5 stops explored</span><progress max={5} value={seen.length} aria-label="Stops explored"/></div>
      <nav className="recruiter-steps" aria-label="Tour stops">{stops.map((item,i)=><button type="button" key={item.id} aria-current={i===step&&!done?'step':undefined} className={i===step&&!done?'selected':''} onClick={()=>go(i)}>{seen.includes(i)&&i!==step?<Check size={17}/>:<item.Icon size={17}/>}<span>{item.label}</span></button>)}</nav>
      {done?<section className="recruiter-card recruiter-finish"><Check size={34}/><h2 tabIndex={-1} ref={heading}>Tour complete</h2><p>{seen.length===stops.length?'All five stops explored.':seen.length+' of five stops explored.'} You've reached the end of the guided portfolio. Revisit any stop, get in touch or explore the full game.</p><div className="recruiter-contact"><Link href="/contact">Contact <ArrowUpRight size={16}/></Link><Link href="/game">Full game <Gamepad2 size={16}/></Link><button onClick={restart}>Restart tour</button></div></section>:<section className="recruiter-card" aria-labelledby="recruiter-stop-title"><div className="recruiter-card-head"><small>STOP 0{step+1} / 05 · SUGGESTED {current.seconds} SEC</small><h2 id="recruiter-stop-title" tabIndex={-1} ref={heading}>{current.title}</h2></div><StopContent id={current.id} contributions={contributions}/><footer className="recruiter-card-footer"><button onClick={()=>go(step-1)} disabled={step===0}><ArrowLeft size={17}/> Previous</button><button className="recruiter-primary" onClick={()=>step===stops.length-1?finish():go(step+1)}>{step===stops.length-1?'Finish tour':'Next stop'} <ArrowRight size={17}/></button></footer></section>}
      <footer className="recruiter-bottom"><Link href="/contact">Contact directly</Link><Link href="/work">All projects</Link><Link href="/">Return to portfolio</Link></footer>
    </div>
  </main>
}
