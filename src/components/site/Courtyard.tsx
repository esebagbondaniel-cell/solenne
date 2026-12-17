import { DIM } from '../../config/dimensions'
import { Batch, type Parts } from '../primitives/Batch'
import { Pool } from './Pool'
import { Vegetation } from './Vegetation'
import { growTrees, scatter } from './vegetationData'

const y = DIM.courtyardLevel
const parts: Parts = []

// Planting beds with soil, pebble margin and bronze edging
export const BEDS: { x: [number, number]; z: [number, number] }[] = [
  { x: [3.6, 5.3], z: [-4.2, 2.2] },
  { x: [-5.3, -4.2], z: [-4.2, 4.2] },
]
for (const { x, z } of BEDS) {
  parts.push(
    ['soil', { x, z, y: [y, y + 0.1] }],
    ['bronze', { x: [x[0] - 0.04, x[0]], z, y: [y, y + 0.14] }],
    ['bronze', { x: [x[1], x[1] + 0.04], z, y: [y, y + 0.14] }],
    ['bronze', { x: [x[0] - 0.04, x[1] + 0.04], z: [z[0] - 0.04, z[0]], y: [y, y + 0.14] }],
    ['bronze', { x: [x[0] - 0.04, x[1] + 0.04], z: [z[1], z[1] + 0.04], y: [y, y + 0.14] }],
  )
}

// Stepping stones along the south side of the pool, set in planting
parts.push(['lawn', { x: [-3.6, 3.4], z: [2.55, 3.85], y: [y, y + 0.015] }])
for (let i = 0; i < 7; i++) {
  const x = -3.5 + i * 0.99
  parts.push(['travertine', { x: [x, x + 0.85], z: [2.7, 3.7], y: [y, y + 0.05] }])
}

// Oak deck on the living room side, with the bench facing the water
for (let z = -4.45; z < -2.45; z += 0.2) {
  parts.push(['oak', { x: [-3.6, 2.9], z: [z, z + 0.18], y: [y, y + 0.06] }])
}
parts.push(
  ['oak', { x: [-2.5, 0.5], z: [-3.75, -3.15], y: [y + 0.41, y + 0.53] }],
  ['travertine', { x: [-2.3, -1.9], z: [-3.68, -3.22], y: [y + 0.06, y + 0.41] }],
  ['travertine', { x: [-0.1, 0.3], z: [-3.68, -3.22], y: [y + 0.06, y + 0.41] }],
  // Integrated seat along the west planting bed
  ['travertine', { x: [-4.15, -3.75], z: [-1.9, 1.9], y: [y, y + 0.34] }],
  ['oak', { x: [-4.18, -3.7], z: [-2, 2], y: [y + 0.34, y + 0.42] }],
  ['linen', { x: [-4.12, -3.8], z: [-1.7, -0.8], y: [y + 0.42, y + 0.5] }],
  ['linen', { x: [-4.12, -3.8], z: [0.8, 1.7], y: [y + 0.42, y + 0.5] }],
  // Low drum table by the bench
  ['bronze', { x: [1.2, 1.9], z: [-3.7, -3], y: [y + 0.06, y + 0.34] }],
)

const trees = growTrees([
  ['sculptural', 4.45, -1.5, 3.5, 1.25, y],
  ['sculptural', -4.75, 3.2, 2.4, 0.7, y],
])
const shrubs = [
  ...scatter([3.9, 5], [-3.9, 1.9], y + 0.2, 26, 0.3, 2),
  ...scatter([-5, -4.5], [-3.9, 3.9], y + 0.2, 24, 0.3, 3),
]
const tufts = [
  ...scatter([3.75, 5.15], [-4, 2], y + 0.08, 90, 0.45, 4, ['#8d9660', '#a3a372', '#6f8050']),
  ...scatter([-5.15, -4.35], [-4, 4], y + 0.08, 90, 0.48, 5, ['#8d9660', '#a3a372', '#6f8050']),
  // Ground cover between the stepping stones
  ...scatter([-3.55, 3.3], [2.55, 2.66], y, 30, 0.14, 6),
  ...scatter([-3.55, 3.3], [3.73, 3.83], y, 30, 0.14, 7),
]

export function Courtyard() {
  return (
    <group>
      <Pool />
      <Batch parts={parts} />
      <Vegetation planting={trees} shrubs={shrubs} tufts={tufts} />
    </group>
  )
}
