import { DIM } from '../../config/dimensions'
import { Batch, type Parts } from '../primitives/Batch'
import { Door } from './Door'

const f = DIM.floorLevel
const front = DIM.house.maxZ
const head = f + DIM.wall.height

const parts: Parts = [
  // Bronze frame around the full-height door (the leaf is in Door.tsx)
  ['bronze', { x: [-1.1, -0.85], y: [f, f + 3], z: [front - 0.22, front - 0.04] }],
  ['bronze', { x: [-1.1, 1.1], y: [f + 3, f + 3.08], z: [front - 0.22, front - 0.04] }],
  ['travertine', { x: [-1.1, 1.1], y: [f + 3.08, head], z: [front - 0.3, front] }],
  // Two tall concrete blades frame the arrival and break through the roof line
  ['concrete', { x: [-2.95, -2.6], y: [0, head + 1.05], z: [front, front + 2.5] }],
  ['concrete', { x: [2.6, 2.95], y: [0, head + 1.05], z: [front, front + 1.5] }],
  // Canopy: bronze edge with an oak soffit
  ['bronze', { x: [-2.6, 2.6], y: [f + 3.14, f + 3.3], z: [front, front + 2.3] }],
  ['oak', { x: [-2.5, 2.5], y: [f + 3.1, f + 3.14], z: [front, front + 2.2] }],
  // Broad floating steps
  ['travertine', { x: [-2.6, 2.6], y: [0.3, 0.4], z: [front, front + 0.75] }],
  ['travertine', { x: [-2.4, 2.4], y: [0.14, 0.23], z: [front + 0.75, front + 1.45] }],
  ['obsidian', { x: [-2.2, 2.2], y: [0, 0.3], z: [front, front + 0.55] }],
  // Low travertine nameplate wall beside the path
  ['travertine', { x: [-5.6, -3.6], y: [0, 0.95], z: [14.3, 14.6] }],
  ['bronze', { x: [-5.2, -4], y: [0.55, 0.65], z: [14.6, 14.63] }],
]

// Oak fins screening the walls either side of the door
for (const [start, count] of [[-5.85, 10], [3.15, 10]]) {
  for (let i = 0; i < count; i++) {
    const x = start + i * 0.27
    parts.push(['oak', { x: [x, x + 0.08], y: [f, head], z: [front, front + 0.16] }])
  }
  parts.push(['bronze', { x: [start - 0.04, start + (count - 1) * 0.27 + 0.12], y: [f - 0.02, f + 0.06], z: [front, front + 0.18] }])
}

export function Entrance() {
  return (
    <group>
      <Batch parts={parts} />
      <Door />
    </group>
  )
}
