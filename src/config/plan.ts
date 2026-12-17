import { DIM } from './dimensions'
import type { SurfaceName } from './materials'

export type Zone = 'private' | 'living' | 'service' | 'circulation'

export interface Room {
  name: string
  zone: Zone
  x: [number, number]
  z: [number, number]
}

export const ZONE_COLORS: Record<Zone, string> = {
  private: '#c9b79c',
  living: '#dccfb4',
  service: '#b3ada0',
  circulation: '#d8d3c8',
}

/** Rectangles that tile the whole house (measured to wall lines). */
export const ROOMS: Room[] = [
  // West wing: private
  { name: 'Master Bedroom', zone: 'private', x: [-14, -8], z: [-12, -6.5] },
  { name: 'Master Bath & Dressing', zone: 'private', x: [-14, -8], z: [-6.5, -3] },
  { name: 'Bedroom 2', zone: 'private', x: [-14, -8], z: [-3, 1] },
  { name: 'Bath 3', zone: 'private', x: [-14, -11], z: [1, 3.2] },
  { name: 'Bath 2', zone: 'private', x: [-11, -8], z: [1, 3.2] },
  { name: 'Bedroom 3', zone: 'private', x: [-14, -8], z: [3.2, 7.2] },
  { name: 'Bedroom 4', zone: 'private', x: [-14, -8], z: [7.2, 11] },
  { name: 'Bedroom Gallery', zone: 'circulation', x: [-8, -6], z: [-12, 11] },
  // North wing: living
  { name: 'Grand Living', zone: 'living', x: [-6, 4], z: [-12, -5] },
  { name: 'Dining', zone: 'living', x: [4, 9], z: [-12, -5] },
  { name: 'Kitchen', zone: 'living', x: [9, 14], z: [-12, -5] },
  // East wing: family and service
  { name: 'Family Lounge', zone: 'living', x: [6, 10], z: [-5, 7.6] },
  { name: 'Pantry', zone: 'service', x: [10, 14], z: [-5, -2] },
  { name: 'Laundry', zone: 'service', x: [10, 14], z: [-2, 1.5] },
  { name: 'Mud Room', zone: 'service', x: [10, 14], z: [1.5, 7.6] },
  { name: 'Service Area', zone: 'service', x: [6, 14], z: [7.6, 11] },
  // South wing: arrival
  { name: 'Gallery Link', zone: 'circulation', x: [-6, -3], z: [5, 7.6] },
  { name: 'Powder Room', zone: 'service', x: [-6, -3], z: [7.6, 11] },
  { name: 'Entrance Foyer', zone: 'circulation', x: [-3, 3], z: [5, 11] },
  { name: 'Lounge Link', zone: 'circulation', x: [3, 6], z: [5, 7.6] },
  { name: 'Cloak & Store', zone: 'service', x: [3, 6], z: [7.6, 11] },
]

export interface Wall {
  axis: 'x' | 'z'
  /** Position of the wall line on the other axis */
  at: number
  from: number
  to: number
  kind: 'solid' | 'glass'
  surface: SurfaceName
  thickness: number
  height: number
}

const { exterior, interior, height: H, livingHeight: L } = DIM.wall
const inset = exterior / 2
const north = DIM.house.minZ + inset
const south = DIM.house.maxZ - inset
const west = DIM.house.minX + inset
const east = DIM.house.maxX - inset

/** A run is a list of [from, to, type]. Gaps between entries are doorways. */
type Type = 'trav' | 'conc' | 'glass' | 'int'

function run(axis: 'x' | 'z', at: number, height: number, parts: [number, number, Type][]): Wall[] {
  return parts.map(([from, to, type]) => ({
    axis,
    at,
    from,
    to,
    height,
    kind: type === 'glass' ? 'glass' : 'solid',
    surface: type === 'trav' ? 'travertine' : type === 'conc' ? 'concrete' : 'plaster',
    thickness: type === 'int' ? interior : type === 'glass' ? 0.08 : exterior,
  }))
}

export const WALLS: Wall[] = [
  // North elevation (terrace side)
  ...run('x', north, H, [[-14, -12.5, 'conc'], [-12.5, -9, 'glass'], [-9, -8, 'conc'], [-8, -6, 'glass']]),
  ...run('x', north, L, [[-6, -1.5, 'glass'], [0.5, 4, 'glass'], [4, 9, 'glass'], [9, 10, 'trav'], [10, 13, 'glass'], [13, 14, 'trav']]),
  // South elevation (street side)
  ...run('x', south, H, [
    [-14, -12, 'trav'], [-12, -10, 'glass'], [-10, -6, 'trav'], [-6, -3, 'conc'],
    [-3, -1.1, 'glass'], [1.1, 3, 'glass'], [3, 6, 'conc'], [6, 9, 'trav'], [10.2, 14, 'trav'],
  ]),
  // West elevation (bedrooms)
  ...run('z', west, H, [
    [-12, -10.5, 'trav'], [-10.5, -7.5, 'glass'], [-7.5, -2.3, 'trav'], [-2.3, 0.3, 'glass'],
    [0.3, 3.9, 'trav'], [3.9, 6.5, 'glass'], [6.5, 7.9, 'trav'], [7.9, 10.3, 'glass'], [10.3, 11, 'trav'],
  ]),
  // East elevation
  ...run('z', east, L, [[-12, -10, 'conc'], [-10, -7, 'glass'], [-7, -5, 'conc']]),
  ...run('z', east, H, [[-5, -0.8, 'conc'], [-0.8, 0.4, 'glass'], [0.4, 8.4, 'conc'], [8.4, 10, 'glass'], [10, 11, 'conc']]),

  // Glazing around the courtyard (gaps are the sliding doors)
  ...run('x', DIM.courtyard.minZ, L, [[-6, -2, 'glass'], [0, 6, 'glass']]),
  ...run('x', DIM.courtyard.maxZ, H, [[-6, -3, 'conc'], [-3, -0.9, 'glass'], [0.9, 3, 'glass'], [3, 6, 'conc']]),
  ...run('z', DIM.courtyard.minX, H, [[-5, -1, 'glass'], [0.8, 5, 'glass']]),
  ...run('z', DIM.courtyard.maxX, H, [[-5, -1, 'glass'], [0.8, 5, 'glass']]),

  // West wing partitions
  ...run('z', -8, H, [[-12, -8, 'int'], [-7, -0.2, 'int'], [0.8, 1.6, 'int'], [2.6, 5.9, 'int'], [6.9, 7.4, 'int'], [8.4, 11, 'int']]),
  ...run('x', -6.5, H, [[-14, -10.2, 'int'], [-9.2, -8, 'int']]),
  ...run('x', -3, H, [[-14, -8, 'int']]),
  ...run('x', 1, H, [[-14, -8, 'int']]),
  ...run('x', 3.2, H, [[-14, -13, 'int'], [-12, -8, 'int']]),
  ...run('x', 7.2, H, [[-14, -8, 'int']]),
  ...run('z', -11, H, [[1, 3.2, 'int']]),
  // Gallery and south wing
  ...run('z', -6, L, [[-12, -7.2, 'int'], [-5.8, -5, 'int']]),
  ...run('z', -6, H, [[7.6, 11, 'int']]),
  ...run('x', 7.6, H, [[-6, -3, 'int'], [3, 6, 'int'], [6, 8, 'int'], [9, 14, 'int']]),
  ...run('z', -3, H, [[7.6, 8.4, 'int'], [9.4, 11, 'int']]),
  ...run('z', 3, H, [[7.6, 8.4, 'int'], [9.4, 11, 'int']]),
  ...run('z', 6, H, [[7.6, 11, 'int']]),
  // East wing partitions
  ...run('x', -5, L, [[6, 7, 'int'], [9, 11, 'int'], [12, 14, 'int']]),
  ...run('z', 10, H, [[-5, -4, 'int'], [-3, -0.7, 'int'], [0.3, 2.8, 'int'], [3.8, 7.6, 'int']]),
  ...run('x', -2, H, [[10, 14, 'int']]),
  ...run('x', 1.5, H, [[10, 14, 'int']]),
]

export const roomArea = (r: Room) => (r.x[1] - r.x[0]) * (r.z[1] - r.z[0])

/** Floor area measured to wall lines (includes wall thickness). */
export const GROSS_AREA = ROOMS.reduce((sum, r) => sum + roomArea(r), 0)
