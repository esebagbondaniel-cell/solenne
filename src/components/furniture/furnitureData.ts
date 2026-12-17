import type { SurfaceName } from '../../config/materials'

/** [material, centre x, centre z, width (x), height, depth (z), lift above floor] */
export type Piece = [SurfaceName, number, number, number, number, number, number?]

const bed = (x: number, z: number, width: number): Piece[] => [
  ['oak', x, z, 2.3, 0.3, width + 0.2],
  ['linen', x + 0.05, z, 2.1, 0.25, width, 0.3],
  ['fabric', x - 1.2, z, 0.15, 1.1, width + 0.4],
  ['plaster', x - 0.7, z, 0.45, 0.12, width - 0.2, 0.55],
]

/** Table top with a recessed base */
const table = (x: number, z: number, w: number, d: number): Piece[] => [
  ['oak', x, z, w, 0.08, d, 0.68],
  ['bronze', x, z, w * 0.5, 0.68, d * 0.4],
]

const chairs = (xs: number[], zs: number[]): Piece[] =>
  xs.flatMap((x) => zs.map((z): Piece => ['fabric', x, z, 0.55, 0.45, 0.55]))

export const FURNITURE: Piece[] = [
  // Rugs
  ['rug', -1.1, -8.7, 5.6, 0.02, 4.4],
  ['rug', 8.2, -0.5, 2.9, 0.02, 4.4],
  ['rug', -11.4, -9.1, 3.4, 0.02, 3.4],
  ['rug', -11.5, -1, 3, 0.02, 2.6],
  ['rug', -11.5, 5.2, 3, 0.02, 2.6],
  ['rug', -11.5, 9.1, 3, 0.02, 2.6],
  // Sofa backs
  ['fabric', -4.22, -8.5, 0.24, 1, 3.6],
  ['fabric', 2.02, -8.5, 0.24, 1, 3.6],
  ['fabric', 9.72, -0.5, 0.24, 0.95, 3.4],

  // Bedrooms (headboards on the west wall)
  ...bed(-12.3, -9.1, 2),
  ...bed(-12.3, -1, 1.6),
  ...bed(-12.3, 5.2, 1.6),
  ...bed(-12.3, 9.1, 1.6),
  // Wardrobes
  ['oak', -9.3, -2.65, 2.2, 2.4, 0.6],
  ['oak', -9.6, 3.55, 2.2, 2.4, 0.6],
  ['oak', -9.6, 10.35, 2.2, 2.4, 0.6],
  ['oak', -12.5, -3.35, 2.4, 2.4, 0.6],
  // Bathrooms: tub and vanities
  ['linen', -12.6, -5, 1.9, 0.55, 0.9],
  ['travertine', -9, -4.4, 0.6, 0.85, 2],
  ['travertine', -13.3, 2.2, 0.55, 0.85, 1.4],
  ['travertine', -10.45, 2.2, 0.55, 0.85, 1.4],
  // Grand living: two sofas facing across a low table
  ['fabric', -3.8, -8.5, 1, 0.75, 3.6],
  ['fabric', 1.6, -8.5, 1, 0.75, 3.6],
  ['fabric', -1.1, -10.6, 2.4, 0.75, 1],
  ['travertine', -1.1, -8.5, 1.8, 0.38, 1.2],
  ['graphite', -5.75, -9.5, 0.3, 0.5, 2.6],
  // Dining for eight
  ...table(6.5, -8.5, 1.2, 3.2),
  ...chairs([5.55, 7.45], [-9.7, -8.9, -8.1, -7.3]),
  // Kitchen: island, run of units and stools
  ['travertine', 11, -8.6, 1.2, 0.92, 3],
  ['graphite', 13.35, -8.5, 0.65, 0.92, 4.5],
  ['oak', 11.7, -5.45, 2.8, 2.4, 0.55],
  ...chairs([10], [-9.5, -8.6, -7.7]),
  // Family lounge
  ['fabric', 9.3, -0.5, 1, 0.7, 3.4],
  ['oak', 7.8, -0.5, 0.9, 0.35, 1.4],
  ['obsidian', 8, 7.4, 2.4, 1.2, 0.15, 0.6],
  // Pantry, laundry, mud room, service
  ['oak', 13.4, -3.5, 0.5, 2.2, 2.6],
  ['linen', 13.3, -1.2, 0.7, 0.9, 0.7],
  ['linen', 13.3, -0.4, 0.7, 0.9, 0.7],
  ['oak', 13.4, 3.2, 0.5, 2, 2.8],
  ['graphite', 13.2, 8.8, 0.9, 1.6, 1.4],
  ['oak', 7, 10.4, 1.6, 2, 0.5],
  // Foyer console, powder vanity, cloak shelving
  ['travertine', -2.65, 9.6, 0.45, 0.85, 1.6],
  ['travertine', -5.55, 9.5, 0.5, 0.85, 1.2],
  ['oak', 5.6, 9.3, 0.5, 2.3, 3],
  // Terrace dining and loungers
  ...table(1, -14, 2.4, 1),
  ...chairs([0.2, 1, 1.8], [-14.85, -13.15]),
  ['linen', 7, -14.3, 0.8, 0.35, 2],
  ['linen', 8.4, -14.3, 0.8, 0.35, 2],
]
