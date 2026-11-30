'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
type Cue='enter'|'inspect'|'talk'|'collect'|'unlock'|'click'
const cues:Record<Cue,number[]>={enter:[220,330,440],inspect:[440,587],talk:[330,392],collect:[523,659,784],unlock:[262,330,392,523,659],click:[440]}

export function useGameAudio(){
  const context=useRef<AudioContext|null>(null)
  const bus=useRef<GainNode|null>(null)
  const enabledRef=useRef(false)
  const musicRef=useRef(true)
  const [enabled,setEnabled]=useState(false)
  const [music,setMusic]=useState(true)
  const [volume,setVolume]=useState(.3)
  const volumeRef=useRef(.3)
  const step=useRef(0)
  const note=useCallback((frequency:number,start:number,duration:number,level:number,type:OscillatorType='sine')=>{
    const ctx=context.current, output=bus.current
    if(!ctx||!output||ctx.state!=='running')return
    const oscillator=ctx.createOscillator(),gain=ctx.createGain()
    oscillator.type=type;oscillator.frequency.value=frequency
    gain.gain.setValueAtTime(.0001,start)
    gain.gain.exponentialRampToValueAtTime(level,start+.025)
    gain.gain.exponentialRampToValueAtTime(.0001,start+duration)
    oscillator.connect(gain);gain.connect(output)
    oscillator.start(start);oscillator.stop(start+duration+.01)
    oscillator.onended=()=>{oscillator.disconnect();gain.disconnect()}
  },[])
  const play=useCallback((cue:Cue)=>{
    const ctx=context.current
    if(!enabledRef.current||!ctx||ctx.state!=='running'||document.hidden)return
    cues[cue].forEach((f,i)=>note(f,ctx.currentTime+i*.075,.22,.15,'sine'))
  },[note])
  const toggle=useCallback(async()=>{
    if(enabledRef.current){
      enabledRef.current=false;setEnabled(false)
      if(bus.current&&context.current)bus.current.gain.setValueAtTime(0,context.current.currentTime)
      return
    }
    try{
      const Audio=window.AudioContext??(window as unknown as {webkitAudioContext?:typeof AudioContext}).webkitAudioContext
      if(!Audio)return
      if(!context.current){context.current=new Audio();bus.current=context.current.createGain();bus.current.connect(context.current.destination);bus.current.gain.value=0}
      await context.current.resume()
      bus.current?.gain.setValueAtTime(volumeRef.current,context.current.currentTime)
      enabledRef.current=true;setEnabled(true);play('click')
    }catch{enabledRef.current=false;setEnabled(false)}
  },[play])
  const toggleMusic=useCallback(()=>{musicRef.current=!musicRef.current;setMusic(musicRef.current)},[])
  const changeVolume=useCallback((value:number)=>{volumeRef.current=value;setVolume(value);if(bus.current&&context.current&&enabledRef.current)bus.current.gain.setTargetAtTime(value,context.current.currentTime,.04)},[])
  useEffect(()=>{
    // Original, low-volume ambient arpeggio; no recordings or downloads required.
    const melody=[110,164.81,220,261.63,130.81,196,261.63,329.63,98,146.83,196,246.94,110,164.81,220,293.66]
    const timer=window.setInterval(()=>{
      const ctx=context.current
      if(!enabledRef.current||!musicRef.current||!ctx||ctx.state!=='running'||document.hidden)return
      const i=step.current++%melody.length,t=ctx.currentTime+.03
      note(melody[i],t,.8,.065,'triangle')
      if(i%4===0)note(melody[i]/2,t,1.65,.085,'sine')
    },460)
    const visibility=()=>{const ctx=context.current;if(!ctx||!bus.current)return;bus.current.gain.setValueAtTime(document.hidden||!enabledRef.current?0:volumeRef.current,ctx.currentTime)}
    document.addEventListener('visibilitychange',visibility)
    return()=>{window.clearInterval(timer);document.removeEventListener('visibilitychange',visibility);enabledRef.current=false;const ctx=context.current;context.current=null;bus.current=null;if(ctx&&ctx.state!=='closed')void ctx.close().catch(()=>undefined)}
  },[note])
  return {enabled,music,volume,toggle,toggleMusic,changeVolume,play}
}
