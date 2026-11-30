'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Gamepad2, X } from 'lucide-react'

export function GameIntro({onStart}:{onStart:()=>void}){
  const dialog=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const el=dialog.current
    if(!el)return
    if(!el.open)el.showModal()
    return()=>{if(el.open)el.close()}
  },[])
  return <dialog ref={dialog} className="game-cinematic" aria-labelledby="game-intro-title" onCancel={event=>{event.preventDefault();onStart()}}>
    <div className="game-cinematic-city" aria-hidden="true"/>
    <div className="game-cinematic-scan" aria-hidden="true"/>
    <div className="game-cinematic-top"><span>MK/26 · NIGHT CITY NETWORK</span><button className="game-interact" onClick={onStart} autoFocus>Skip intro <X size={15}/></button></div>
    <div className="game-cinematic-content">
      <div className="game-cinematic-core" aria-hidden="true"><i/><i/><img src="/images/game/robot.svg" alt=""/></div>
      <p className="game-cinematic-kicker">SYSTEM ONLINE / PORTFOLIO QUEST</p>
      <h2 id="game-intro-title">Night City<span>Chronicles.</span></h2>
      <p className="game-cinematic-sub">Six districts. One engineering journey. Discover the projects, people and technologies behind the portfolio.</p>
      <div className="game-cinematic-missions"><span>01 / EXPLORE</span><span>02 / DISCOVER</span><span>03 / UNLOCK</span></div>
      <div className="game-cinematic-actions"><button className="game-cinematic-start" onClick={onStart}><Gamepad2 size={21}/> ENTER NIGHT CITY <ArrowRight size={20}/></button><Link href="/game/recruiter" className="game-interact">Recruiter speedrun <ArrowRight size={15}/></Link><Link href="/" className="game-interact">Normal Mode</Link></div>
      <p className="game-cinematic-help">WASD / ZQSD / arrows · E interact · Mobile joystick</p>
    </div>
    <div className="game-cinematic-bottom" aria-hidden="true"><span>SECURE CONNECTION ESTABLISHED</span><span>BUILD 13 / ACCESS GRANTED</span></div>
  </dialog>
}
