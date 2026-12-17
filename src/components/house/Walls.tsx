import { DIM } from '../../config/dimensions'
import { WALLS } from '../../config/plan'
import { Batch, type Parts } from '../primitives/Batch'

const f = DIM.floorLevel

const parts: Parts = WALLS.filter((w) => w.kind === 'solid').map((w) => {
  const along = [w.from, w.to] as const
  const across = [w.at - w.thickness / 2, w.at + w.thickness / 2] as const
  return [w.surface, { x: w.axis === 'x' ? along : across, z: w.axis === 'x' ? across : along, y: [f, f + w.height] }]
})

export function Walls() {
  return <Batch parts={parts} />
}
