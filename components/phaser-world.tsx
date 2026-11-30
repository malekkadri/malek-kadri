'use client'

import { useEffect, useRef, useState } from 'react'
import type PhaserTypes from 'phaser'
import type { WorldPoint, MotionIntegrator, SimulationFrame } from './game-world-physics'

type View = { position: WorldPoint; moving: boolean; facing: number; room: string | null }
type Props = View & { onReady: (ready: boolean) => void; onFrame:SimulationFrame; lowPower:boolean }
const artwork: Record<string,string> = {
  profile:'academy-lobby',stack:'technology-lab',work:'project-museum',
  career:'career-archive',source:'open-source-hq',contact:'recruitment-center',
}
const walkFrames=['robot-step-left','robot-step-neutral','robot-step-right','robot-step-neutral']

// The Phaser scene drives the simulation clock and Arcade motion integration.
// Authored floor polygons and accessible HTML interactions remain authoritative.
export function PhaserWorld({position,moving,facing,room,onReady,onFrame,lowPower}:Props) {
  const host=useRef<HTMLDivElement>(null)
  const view=useRef<View>({position,moving,facing,room})
  const [ready,setReady]=useState(false)
  const power=useRef(lowPower)
  useEffect(()=>{power.current=lowPower;host.current?.dispatchEvent(new Event('mk-quality'))},[lowPower])
  useEffect(()=>{view.current={position,moving,facing,room}},[position,moving,facing,room])
  useEffect(()=>{
    let cancelled=false
    let cleanup: (()=>void)|undefined
    const element=host.current
    if(!element)return
    async function boot(){
      try {
        const {default:Phaser}=await import('phaser')
        if(cancelled||!element)return
        const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)')
        let operational=false
        class DistrictScene extends Phaser.Scene {
          private body?: PhaserTypes.Physics.Arcade.Body
          private lastW=0
          private lastH=0
          private integrate:MotionIntegrator=(point,delta,seconds)=>{
            if(!this.body||seconds<=0)return {x:point.x+delta.x,y:point.y+delta.y}
            // Work in normalized map coordinates (10 physics units per map percent).
            const body=this.body
            try{
              body.reset(point.x*10,point.y*10)
              const x=body.x,y=body.y
              body.setVelocity(delta.x*10/seconds,delta.y*10/seconds)
              this.physics.world.step(seconds)
              const next={x:point.x+(body.x-x)/10,y:point.y+(body.y-y)/10}
              body.stop()
              if(Number.isFinite(next.x)&&Number.isFinite(next.y))return next
            }catch{body.stop()}
            return {x:point.x+delta.x,y:point.y+delta.y}
          }
          private backdrop?: PhaserTypes.GameObjects.Image
          private robot?: PhaserTypes.GameObjects.Sprite
          private shadow?: PhaserTypes.GameObjects.Ellipse
          private sceneRoom:string|null|undefined
          constructor(){super('district')}
          preload(){
            this.load.svg('city','/images/game/arena-v3.svg',{width:1000,height:620})
            this.load.svg('robot-idle','/images/game/robot.svg',{width:160,height:176})
            for(const name of new Set(walkFrames))this.load.svg(name,'/images/game/'+name+'.svg',{width:160,height:176})
            for(const [id,name] of Object.entries(artwork))this.load.image('room-'+id,'/images/game/'+name+'.webp')
          }
          create(){
            if(cancelled||!this.textures.exists('robot-idle'))return
            this.body=this.physics.add.body(0,0,4,4)
            this.body.setAllowGravity(false)
            this.body.setMaxVelocity(5000,5000)
            this.backdrop=this.add.image(0,0,'__MISSING').setOrigin(0).setDepth(0).setVisible(false)
            this.shadow=this.add.ellipse(0,0,10,4,0x051a13,.48).setDepth(1)
            this.robot=this.add.sprite(0,0,'robot-idle').setOrigin(.5,1).setDepth(2)
            if(walkFrames.every(key=>this.textures.exists(key))){
              this.anims.create({key:'mk-walk',frames:walkFrames.map(key=>({key})),frameRate:10,repeat:-1})
            }
            this.update()
            if(!cancelled){operational=true;setReady(true);onReady(true)}
          }
          update(){
            if(!this.robot||!this.backdrop||!this.shadow)return
            if(cancelled)return
            const simulated=operational?onFrame(performance.now(),this.integrate):view.current.position
            const state=view.current,w=this.scale.width,h=this.scale.height
            const resize=w!==this.lastW||h!==this.lastH
            let changed=false
            if(this.sceneRoom!==state.room){
              this.sceneRoom=state.room;changed=true
              const key=state.room?'room-'+state.room:'city'
              if(this.textures.exists(key))this.backdrop.setTexture(key).setVisible(true)
              else this.backdrop.setVisible(false)
            }
            if(this.backdrop.visible&&(resize||changed))this.backdrop.setDisplaySize(w,h)
            this.lastW=w;this.lastH=h
            const hostWidth=displayWidth||w, factor=w/hostWidth
            const mobile=hostWidth<600
            const size=(state.room?(mobile?30:Math.max(30,Math.min(47,hostWidth*.04))):(mobile?44:Math.max(42,Math.min(66,hostWidth*.052))))*factor
            const x=simulated.x*w/100,y=simulated.y*h/100
            this.shadow.setPosition(x,y-3).setDisplaySize(size*.65,size*.16)
            this.robot.setPosition(x,y).setDisplaySize(size,size*1.1).setFlipX(state.facing<0)
            const walk=state.moving&&!reducedMotion.matches&&this.anims.exists('mk-walk')
            if(walk){if(!this.robot.anims.isPlaying)this.robot.play('mk-walk')}
            else if(this.robot.anims.isPlaying||this.robot.texture.key!=='robot-idle'){
              this.robot.stop();this.robot.setTexture('robot-idle').setDisplaySize(size,size*1.1)
            }
          }
        }
        let displayWidth=element.clientWidth,displayHeight=element.clientHeight
        const game=new Phaser.Game({
          type:Phaser.AUTO,parent:element,width:Math.max(1,element.clientWidth),height:Math.max(1,element.clientHeight),
          transparent:true,banner:false,scene:DistrictScene,
          physics:{default:'arcade',arcade:{gravity:{x:0,y:0},fixedStep:true,fps:60,customUpdate:true,useTree:false,debug:false}},
          scale:{mode:Phaser.Scale.NONE},audio:{noAudio:true},
          input:{keyboard:false,mouse:false,touch:false,gamepad:false},
          render:{antialias:true,roundPixels:false},
        })
        const resize=()=>{
          if(cancelled)return
          displayWidth=element.clientWidth;displayHeight=element.clientHeight
          const factor=power.current ? .75 : 1
          const w=Math.max(1,Math.round(displayWidth*factor)),h=Math.max(1,Math.round(displayHeight*factor))
          if(w!==game.scale.width||h!==game.scale.height)game.scale.resize(w,h)
        }
        const observer=new ResizeObserver(resize)
        observer.observe(element);element.addEventListener('mk-quality',resize)
        const failed=(event:Event)=>{event.preventDefault();operational=false;if(!cancelled){setReady(false);onReady(false)}}
        game.canvas?.addEventListener('webglcontextlost',failed)
        cleanup=()=>{operational=false;observer.disconnect();element.removeEventListener('mk-quality',resize);game.canvas?.removeEventListener('webglcontextlost',failed);game.destroy(true)}
        if(cancelled)cleanup()
      }catch{
        if(!cancelled){setReady(false);onReady(false)}
      }
    }
    void boot()
    return()=>{cancelled=true;cleanup?.()}
  },[onReady,onFrame])
  return <div ref={host} className={'game-phaser-layer'+(ready?' is-ready':'')} aria-hidden="true"/>
}
