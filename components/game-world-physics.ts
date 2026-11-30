export type WorldPoint = { x: number; y: number }
export type Obstacle = WorldPoint & { rx: number; ry: number }
export type MotionIntegrator = (point:WorldPoint,delta:WorldPoint,seconds:number)=>WorldPoint
export type SimulationFrame = (now:number,integrate?:MotionIntegrator)=>WorldPoint
export const FIXED_STEP=1/60

export const clampPoint = (p:WorldPoint):WorldPoint => ({x:Math.max(6,Math.min(94,p.x)),y:Math.max(9,Math.min(93,p.y))})

// Ground footprints matched to the decorative towers in arena-v3.svg.
export const cityObstacles:Obstacle[] = [
  [75,73,31,12.5],[278,72,22.5,9],[339,118,19.5,10],[592,52,29,11],[663,65,20,9.5],
  [907,105,33,12.5],[924,265,24.5,10],[82,412,29.5,12.5],[126,510,24,9],
  [348,525,30,11],[472,504,22.5,9],[659,333,24,9],[903,441,22.5,9],[928,547,25,11.5],[298,333,21.5,9],
].map(([x,y,w,h])=>({x:x/10,y:(y+h+14)/6.2,rx:w/10+1.2,ry:h/6.2+1.6}))

export function insidePolygon(p:WorldPoint,polygon:WorldPoint[]){
  let inside=false
  for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
    const a=polygon[i],b=polygon[j]
    if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)inside=!inside
  }
  return inside
}
export function blocked(p:WorldPoint,obstacles:Obstacle[],floor?:WorldPoint[][]) {
  if(floor&&!floor.some(poly=>insidePolygon(p,poly)))return true
  return obstacles.some(o=>((p.x-o.x)/o.rx)**2+((p.y-o.y)/o.ry)**2<1)
}

// Axis-separated collision response allows the player to slide along obstacles.
export function slide(p:WorldPoint,delta:WorldPoint,obstacles:Obstacle[],floor?:WorldPoint[][]):WorldPoint {
  if(!Number.isFinite(delta.x)||!Number.isFinite(delta.y))return p
  // Substep movement so sprinting cannot tunnel through narrow wall boundaries.
  const steps=Math.max(1,Math.ceil(Math.hypot(delta.x,delta.y)/.45))
  let a=p
  for(let i=0;i<steps;i++){
    const x=clampPoint({x:a.x+delta.x/steps,y:a.y})
    if(!blocked(x,obstacles,floor))a=x
    const y=clampPoint({x:a.x,y:a.y+delta.y/steps})
    if(!blocked(y,obstacles,floor))a=y
  }
  return a
}

function clearLine(a:WorldPoint,b:WorldPoint,obstacles:Obstacle[],floor?:WorldPoint[][]) {
  const steps=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/.65))
  for(let i=1;i<=steps;i++)if(blocked({x:a.x+(b.x-a.x)*i/steps,y:a.y+(b.y-a.y)*i/steps},obstacles,floor))return false
  return true
}

// Breadth-first grid navigation for tap-to-walk; line-of-sight smoothing removes unnecessary turns.
export function findPath(start:WorldPoint,goal:WorldPoint,obstacles:Obstacle[],floor?:WorldPoint[][]):WorldPoint[] {
  if(!Number.isFinite(goal.x)||!Number.isFinite(goal.y))return []
  const destination=clampPoint(goal)
  if(blocked(destination,obstacles,floor))return []
  if(clearLine(start,destination,obstacles,floor))return [destination]
  const nodes:WorldPoint[]=[]
  for(let y=9;y<=93;y+=2)for(let x=6;x<=94;x+=2)nodes.push({x,y})
  const cols=45,rows=43
  const nearest=(p:WorldPoint)=>{
    const ranked=nodes.map((n,i)=>({i,d:Math.hypot(n.x-p.x,n.y-p.y)})).sort((a,b)=>a.d-b.d)
    return ranked.find(n=>!blocked(nodes[n.i],obstacles,floor)&&clearLine(p,nodes[n.i],obstacles,floor))?.i
  }
  const s=nearest(start),e=nearest(destination)
  if(s===undefined||e===undefined)return []
  const parent=new Int32Array(nodes.length).fill(-1)
  parent[s]=s
  const queue=[s]
  for(let cursor=0;cursor<queue.length&&parent[e]===-1;cursor++){
    const i=queue[cursor],x=i%cols,y=Math.floor(i/cols)
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){
      const nx=x+dx,ny=y+dy,j=ny*cols+nx
      if(nx<0||nx>=cols||ny<0||ny>=rows||parent[j]!==-1||blocked(nodes[j],obstacles,floor)||!clearLine(nodes[i],nodes[j],obstacles,floor))continue
      parent[j]=i;queue.push(j)
    }
  }
  if(parent[e]===-1)return []
  const raw:WorldPoint[]=[destination]
  for(let i=e;i!==s;i=parent[i])raw.push(nodes[i])
  raw.push(nodes[s]);raw.reverse()
  const result:WorldPoint[]=[]
  let anchor=start,index=0
  while(index<raw.length){
    let far=index
    for(let j=index+1;j<raw.length;j++){if(clearLine(anchor,raw[j],obstacles,floor))far=j;else break}
    result.push(raw[far]);anchor=raw[far];index=far+1
  }
  return result
}

/** A bounded clock: never simulate an unbounded backlog after a hidden tab or lag spike. */
export function fixedSteps(accumulator:number,elapsed:number){
  const total=Math.min(FIXED_STEP*4,Math.max(0,accumulator)+Math.max(0,Math.min(elapsed,.1)))
  const count=Math.min(4,Math.floor((total+1e-9)/FIXED_STEP))
  return {count,remainder:Math.max(0,total-count*FIXED_STEP)}
}
