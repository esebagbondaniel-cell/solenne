import { DIM } from '../../config/dimensions'
import { getMaterial } from '../../materials/library'
import { InstancedItems, unitBox, type Item } from '../primitives/InstancedItems'

/** [x, z, base height, top height] */
const POSITIONS: [number, number, number, number][] = []
const f = DIM.floorLevel
const living = f + DIM.wall.livingHeight
const standard = f + DIM.wall.height

// Terrace colonnade under the living roof
for (const x of [-5.8, -1, 4, 9, 14]) POSITIONS.push([x, -13.9, f - 0.05, living])
// Open-plan supports between living, dining and kitchen
for (const x of [4, 9]) POSITIONS.push([x, -8.5, f, living])
// Courtyard corners
for (const x of [-5.55, 5.55]) {
  POSITIONS.push([x, 4.55, DIM.courtyardLevel, standard])
  POSITIONS.push([x, -4.55, DIM.courtyardLevel, living])
}
// Carport
const p = DIM.parking
for (const x of [p.minX + 0.15, p.maxX - 0.15]) {
  for (const z of [p.minZ + 0.8, p.maxZ - 0.15]) POSITIONS.push([x, z, 0, p.roofHeight])
}

// Slim cruciform bronze posts: two crossed blades each
const items: Item[] = POSITIONS.flatMap(([x, z, y0, y1]) =>
  [[0.2, 0.07], [0.07, 0.2]].map(([w, d]): Item => ({
    position: [x, (y0 + y1) / 2, z],
    scale: [w, y1 - y0, d],
  })),
)

export function Columns() {
  return <InstancedItems items={items} geometry={unitBox} material={getMaterial('bronze')} />
}
