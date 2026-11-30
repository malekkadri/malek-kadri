'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { FormEvent } from 'react'
import type { Contribution } from '@/lib/github-contributions'
import { answerPortfolio } from './game-guide-knowledge'
import type { GuideAnswer } from './game-guide-knowledge'

type Turn={question:string;answer:GuideAnswer}
const suggestions=['Tell me about Prisme CRM','Where did you study?','What is your Symfony experience?','Show open-source contributions','How can I contact you?']
export function GameGuide({contributions}:{contributions:Contribution[]}){
  const [question,setQuestion]=useState('')
  const [turns,setTurns]=useState<Turn[]>([])
  const [lastText,setLastText]=useState('')
  const bottom=useRef<HTMLDivElement>(null)
  const latest=turns.at(-1)
  useEffect(()=>{
    if(!latest)return
    const text=latest.answer.text
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setLastText(text);return}
    let count=0
    const timer=window.setInterval(()=>{count+=8;setLastText(text.slice(0,count));if(count>=text.length)window.clearInterval(timer)},18)
    return()=>window.clearInterval(timer)
  },[latest])
  useEffect(()=>{bottom.current?.scrollIntoView({block:'nearest'})},[turns,lastText])
  function ask(value:string){
    const clean=value.trim().slice(0,250)
    if(!clean)return
    const answer=answerPortfolio(clean,contributions)
    setLastText('');setTurns(previous=>[...previous.slice(-9),{question:clean,answer}]);setQuestion('')
  }
  function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();ask(question)}
  return <div className="game-guide-chat">
    <header><img src="/images/game/npc.svg" alt=""/><div><h3>MK Guide</h3><small>PORTFOLIO KNOWLEDGE TERMINAL / LOCAL</small></div><button className="game-room-exit" onClick={()=>{setTurns([]);setLastText('')}}>Clear</button></header>
    <div className="game-chat-log" aria-label="Conversation">
      <div className="game-chat-bubble"><small>MK GUIDE</small><p>Welcome, explorer. Ask me about the developer's projects, education, technologies, career or GitHub contributions.</p></div>
      {turns.map((turn,i)=><div key={i} className="game-chat-turn"><div className="game-chat-bubble is-user"><small>MK-26 / YOU</small><p>{turn.question}</p></div><div className="game-chat-bubble"><small>MK GUIDE</small><p aria-hidden={i===turns.length-1}>{i===turns.length-1?lastText:turn.answer.text}</p>{i===turns.length-1&&<span className="sr-only" aria-live="polite">{turn.answer.text}</span>}<div className="game-chat-links">{turn.answer.links.map(link=>link.href.startsWith('/')?<Link key={link.href} href={link.href}>{link.label} ↗</Link>:<a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div></div></div>)}
      <div ref={bottom}/>
    </div>
    <div className="game-chat-suggestions">{suggestions.map(s=><button className="game-room-exit" key={s} onClick={()=>ask(s)}>{s}</button>)}</div>
    <form onSubmit={submit}><input aria-label="Ask the portfolio guide" value={question} maxLength={250} onChange={e=>setQuestion(e.target.value)} placeholder="Ask about a project or skill…" autoComplete="off"/><button className="game-interact" disabled={!question.trim()} type="submit">SEND</button></form>
    <small>Searches public portfolio data locally. No external AI service, no chat data sent to a server. English answers; common French and Arabic keywords supported.</small>
  </div>
}
