import { DIM } from '../../config/dimensions'
import { Batch, type Parts } from '../primitives/Batch'
import { Vegetation } from './Vegetation'
import { growTrees, scatter, type Tree } from './vegetationData'

const { plot, parking } = DIM
const wall: [number, number] = [0, 1.4]

const parts: Parts = [
  // Entry path and driveway
  ['paving', { x: [-1.4, 1.4], z: [12.4, plot.maxZ], y: [0, 0.04] }],
  ['asphalt', { x: [parking.minX, parking.maxX], z: [11, plot.maxZ], y: [0, 0.03] }],
  // Street frontage: pavement, kerb and road
  ['paving', { x: [-60, 60], z: [plot.maxZ, plot.maxZ + 2.4], y: [-0.05, 0.02] }],
  ['plinth', { x: [-60, 60], z: [plot.maxZ + 2.4, plot.maxZ + 2.7], y: [-0.05, 0.1] }],
  ['asphalt', { x: [-60, 60], z: [plot.maxZ + 2.7, plot.maxZ + 9], y: [-0.05, -0.02] }],
  // Boundary walls, open at the front for arrival
  ['concrete', { x: [plot.minX, plot.minX + 0.25], z: [plot.minZ, plot.maxZ], y: wall }],
  ['concrete', { x: [plot.maxX - 0.25, plot.maxX], z: [plot.minZ, plot.maxZ], y: wall }],
  ['concrete', { x: [plot.minX + 0.25, plot.maxX - 0.25], z: [plot.minZ, plot.minZ + 0.25], y: wall }],
  // Neighbouring streets, so the city ground is not one blank plane
  ['asphalt', { x: [-37, -31], z: [-90, 90], y: [-0.06, -0.035] }],
  ['asphalt', { x: [31, 37], z: [-90, 90], y: [-0.06, -0.033] }],
  ['asphalt', { x: [-90, 90], z: [-38, -32], y: [-0.06, -0.031] }],
  // Gravel margin around the house
  ['plinth', { x: [-14.9, -14], z: [-12, 11], y: [0, 0.03] }],
  ['plinth', { x: [14, 14.9], z: [-12, 11], y: [0, 0.03] }],
  // Terrace planters
  ['graphite', { x: [-5.5, -3.5], z: [-15.7, -15.1], y: [0.4, 0.9] }],
  ['graphite', { x: [11.5, 13.5], z: [-15.7, -15.1], y: [0.4, 0.9] }],
]

for (const x of [[plot.minX + 0.25, -3], [3, 6.5], [14.5, plot.maxX - 0.25]] as [number, number][]) {
  parts.push(
    ['travertine', { x, z: [plot.maxZ - 0.3, plot.maxZ], y: [0, 1] }],
    ['bronze', { x, z: [plot.maxZ - 0.32, plot.maxZ + 0.02], y: [1, 1.05] }],
  )
}

const TREES: Tree[] = [
  ['broad', -18, -16.5, 4.6, 1.9, 0], ['column', -19.2, -10, 5.2, 0.8, 0], ['column', -19.2, -7.6, 4.4, 0.7, 0],
  ['broad', -17.8, 0.5, 4.2, 1.7, 0], ['column', -19.2, 7, 4.8, 0.75, 0], ['broad', -16.5, 16.5, 4.8, 2, 0],
  ['sculptural', -9.5, 16.5, 3, 1.4, 0], ['broad', 18, -16.5, 4.4, 1.8, 0], ['column', 19.2, -9, 5, 0.8, 0],
  ['column', 19.2, -6.6, 4.3, 0.7, 0], ['broad', 18, 2, 4.1, 1.6, 0], ['sculptural', 18, 15, 3.2, 1.4, 0],
  ['column', -10, -19.4, 5.4, 0.8, 0], ['broad', -2, -19, 3.9, 1.5, 0], ['column', 7, -19.4, 4.8, 0.75, 0],
  // Street trees
  ['broad', -27, -12, 3.8, 1.6, 0], ['broad', -27, 6, 4.2, 1.7, 0], ['broad', 27, -14, 4, 1.7, 0],
  ['broad', 27, 4, 3.6, 1.5, 0], ['broad', -14, -27, 4.1, 1.7, 0], ['broad', 12, -27, 3.7, 1.5, 0],
  ['broad', -26, 22.2, 4.2, 1.5, 0], ['broad', -12, 22.2, 4.2, 1.5, 0], ['broad', 22, 22.2, 4.2, 1.5, 0],
]
const trees = growTrees(TREES)

const shrubs = [
  ...scatter([-13.5, -6.5], [11.6, 12.5], 0.28, 22, 0.42, 11),
  ...scatter([-13, -8], [-13.4, -12.6], 0.28, 12, 0.4, 12),
  ...scatter([-16.3, -15.3], [-11, 10], 0.28, 34, 0.42, 13),
  ...scatter([-20, -4], [19.2, 20.2], 0.25, 30, 0.38, 14),
  ...scatter([-5.3, -3.7], [-15.6, -15.2], 1.05, 6, 0.3, 15),
  ...scatter([11.7, 13.3], [-15.6, -15.2], 1.05, 6, 0.3, 16),
]
const GRASS = ['#9aa066', '#b0a878', '#7d8c56']
const tufts = [
  ...scatter([-13.5, -6.5], [12.4, 13.4], 0, 70, 0.55, 21, GRASS),
  ...scatter([-3, -1.7], [13.5, 19], 0, 40, 0.45, 22, GRASS),
  ...scatter([1.7, 3], [13.5, 19], 0, 40, 0.45, 23, GRASS),
  ...scatter([-16.6, -15.2], [-11, 10], 0, 90, 0.55, 24, GRASS),
  ...scatter([15.2, 16.4], [-11, 9], 0, 80, 0.55, 25, GRASS),
  ...scatter([-19.5, 19.5], [-20.3, -19.4], 0, 110, 0.65, 26, GRASS),
]

export function Landscape() {
  return (
    <group>
      <Batch parts={parts} />
      <Vegetation planting={trees} shrubs={shrubs} tufts={tufts} />
    </group>
  )
}
