'use client'

import { useEffect, useRef, useState } from 'react'
import type PhaserTypes from 'phaser'
import type { WorldPoint } from './game-world-physics'

type View = { position: WorldPoint; moving: boolean; facing: number; room: string | null }
type Props = View & { onReady: (ready: boolean) => void }
const artwork: Record<string,string> = {
  profile:'academy-lobby',stack:'technology-lab',work:'project-museum',
  career:'career-archive',source:'open-source-hq',contact:'recruitment-center',
}
const walkFrames=['robot-step-left','robot-step-neutral','robot-step-right','robot-step-neutral']

// The canvas is a presentation layer. Existing room navigation and accessible HTML
// controls remain authoritative, and remain usable if the renderer cannot boot.
export function PhaserWorld({position,moving,facing,room,onReady}:Props) {
  const host=useRef<HTMLDivElement>(null)
  const view=useRef<View>({position,moving,facing,room})
  const [ready,setReady]=useState(false)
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
        class DistrictScene extends Phaser.Scene {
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
            this.backdrop=this.add.image(0,0,'__MISSING').setOrigin(0).setDepth(0).setVisible(false)
            this.shadow=this.add.ellipse(0,0,10,4,0x051a13,.48).setDepth(1)
            this.robot=this.add.sprite(0,0,'robot-idle').setOrigin(.5,1).setDepth(2)
            if(walkFrames.every(key=>this.textures.exists(key))){
              this.anims.create({key:'mk-walk',frames:walkFrames.map(key=>({key})),frameRate:10,repeat:-1})
            }
            this.update()
            if(!cancelled){setReady(true);onReady(true)}
          }
          update(){
            if(!this.robot||!this.backdrop||!this.shadow)return
            const state=view.current,w=this.scale.width,h=this.scale.height
            if(this.sceneRoom!==state.room){
              this.sceneRoom=state.room
              const key=state.room?'room-'+state.room:'city'
              if(this.textures.exists(key))this.backdrop.setTexture(key).setVisible(true)
              else this.backdrop.setVisible(false)
            }
            if(this.backdrop.visible)this.backdrop.setDisplaySize(w,h)
            const mobile=element!.clientWidth<600
            const size=state.room?(mobile?30:Math.max(30,Math.min(47,w*.04))):(mobile?44:Math.max(42,Math.min(66,w*.052)))
            const x=state.position.x*w/100,y=state.position.y*h/100
            this.shadow.setPosition(x,y-3).setDisplaySize(size*.65,size*.16)
            this.robot.setPosition(x,y).setDisplaySize(size,size*1.1).setFlipX(state.facing<0)
            const walk=state.moving&&!reducedMotion.matches&&this.anims.exists('mk-walk')
            if(walk){if(!this.robot.anims.isPlaying)this.robot.play('mk-walk')}
            else if(this.robot.anims.isPlaying||this.robot.texture.key!=='robot-idle'){
              this.robot.stop();this.robot.setTexture('robot-idle').setDisplaySize(size,size*1.1)
            }
          }
        }
        const game=new Phaser.Game({
          type:Phaser.AUTO,parent:element,width:Math.max(1,element.clientWidth),height:Math.max(1,element.clientHeight),
          transparent:true,banner:false,scene:DistrictScene,
          scale:{mode:Phaser.Scale.NONE},audio:{noAudio:true},
          input:{keyboard:false,mouse:false,touch:false,gamepad:false},
          render:{antialias:true,roundPixels:false},
        })
        const observer=new ResizeObserver(()=>{
          if(cancelled)return
          const w=element.clientWidth,h=element.clientHeight
          if(w>0&&h>0)game.scale.resize(w,h)
        })
        observer.observe(element)
        const failed=()=>{if(!cancelled){setReady(false);onReady(false)}}
        game.canvas?.addEventListener('webglcontextlost',failed)
        cleanup=()=>{observer.disconnect();game.canvas?.removeEventListener('webglcontextlost',failed);game.destroy(true)}
        if(cancelled)cleanup()
      }catch{
        if(!cancelled){setReady(false);onReady(false)}
      }
    }
    void boot()
    return()=>{cancelled=true;cleanup?.()}
  },[onReady])
  return <div ref={host} className={'game-phaser-layer'+(ready?' is-ready':'')} aria-hidden="true"/>
}
