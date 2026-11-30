import type { WorldPoint } from './game-world-physics'
type RoomId='profile'|'stack'|'work'|'career'|'source'|'contact'
type Pair=[number,number]
type Anchor={ marker:WorldPoint; approach:WorldPoint }
const point=([x,y]:Pair):WorldPoint=>({x,y})
const poly=(pairs:Pair[])=>pairs.map(point)
const anchor=(marker:Pair,approach:Pair):Anchor=>({marker:point(marker),approach:point(approach)})

// Coordinates measured against the individual WebP illustrations.
// The character's feet must remain inside these conservative floor corridors.
export const roomFloors:Record<RoomId,WorldPoint[][]>={
  profile:[poly([[34,69],[42,70],[58,70],[66,69],[66,80],[72,93],[28,93],[34,80]])],
  stack:[poly([[37,71],[45,68],[55,68],[63,71],[65,93],[35,93]])],
  work:[poly([[20,78],[31,76],[40,78],[60,78],[69,76],[80,78],[80,86],[72,93],[28,93],[20,86]])],
  career:[poly([[48,65],[57,64],[62,68],[66,75],[78,79],[85,83],[85,93],[65,93],[60,87],[57,77],[48,73]])],
  source:[poly([[46,63],[54,63],[58,79],[62,93],[38,93],[42,79]])],
  contact:[poly([[39,71],[44,70],[56,70],[61,71],[61,74],[66,78],[66,91],[61,93],[39,93],[34,91],[34,78],[39,74]]),poly([[34,89],[66,89],[66,93],[34,93]])],
}
export const roomSpawns:Record<RoomId,WorldPoint>={
  profile:point([50,90]),stack:point([50,90]),work:point([50,90]),career:point([74,90]),source:point([50,90]),contact:point([50,92]),
}
export const roomAnchors:Record<RoomId,Anchor[]>={
  profile:[anchor([13,62],[36,75]),anchor([50,54],[50,73]),anchor([86,62],[64,75])],
  stack:[anchor([17,40],[39,75]),anchor([32,32],[45,72]),anchor([82,37],[61,75]),anchor([19,66],[39,87]),anchor([81,65],[61,87])],
  work:[anchor([12,34],[28,81]),anchor([23,38],[35,82]),anchor([36,33],[42,81]),anchor([44,35],[48,81]),anchor([56,35],[54,81]),anchor([64,33],[60,81]),anchor([77,36],[67,82]),anchor([89,39],[74,81]),anchor([50,63],[50,86])],
  career:[anchor([40,29],[53,68]),anchor([48,30],[57,70]),anchor([56,30],[60,73]),anchor([65,30],[65,78]),anchor([73,31],[73,83]),anchor([81,31],[80,88])],
  source:[anchor([18,35],[46,73]),anchor([50,31],[50,67]),anchor([82,35],[54,73])],
  contact:[anchor([50,49],[57,73]),anchor([77,37],[63,85])],
}
export const roomNpcPositions:Partial<Record<RoomId,WorldPoint>>={profile:point([42,85]),stack:point([45,84]),source:point([45,85]),contact:point([38,86])}
export const roomShardPositions:Partial<Record<RoomId,WorldPoint>>={profile:point([60,87]),stack:point([57,89]),work:point([65,89]),career:point([58,74]),source:point([55,87])}
