import { DIM } from '../../config/dimensions'
import { WALLS, type Wall } from '../../config/plan'
import { getGlass, getMaterial } from '../../materials/library'
import { InstancedItems, unitBox, type Item } from '../primitives/InstancedItems'

const { mullionSpacing } = DIM.glazing
const panes: Item[] = []
const frames: Item[] = []
/** Height of the slim transom that lines through all the windows */
const TRANSOM = 2.75

for (const wall of WALLS.filter((w): w is Wall => w.kind === 'glass')) {
  const length = wall.to - wall.from
  const mid = (wall.from + wall.to) / 2
  const alongX = wall.axis === 'x'
  const at = (along: number, y: number): Item['position'] =>
    alongX ? [along, y, wall.at] : [wall.at, y, along]
  const size = (along: number, h: number, depth: number): Item['scale'] =>
    alongX ? [along, h, depth] : [depth, h, along]

  const base = DIM.floorLevel
  panes.push({ position: at(mid, base + wall.height / 2), scale: size(length, wall.height, 0.02) })

  // Deep sill and head, slim transom
  frames.push(
    { position: at(mid, base + 0.05), scale: size(length, 0.1, 0.14) },
    { position: at(mid, base + wall.height - 0.05), scale: size(length, 0.1, 0.14) },
    { position: at(mid, base + TRANSOM), scale: size(length, 0.04, 0.08) },
  )
  const bays = Math.max(1, Math.round(length / mullionSpacing))
  for (let i = 0; i <= bays; i++) {
    const end = i === 0 || i === bays
    frames.push({
      position: at(wall.from + (length * i) / bays, base + wall.height / 2),
      scale: size(end ? 0.09 : 0.045, wall.height, end ? 0.14 : 0.12),
    })
  }
}

export function Glazing() {
  return (
    <group>
      <InstancedItems items={frames} geometry={unitBox} material={getMaterial('bronze')} />
      <InstancedItems items={panes} geometry={unitBox} material={getGlass()} castShadow={false} receiveShadow={false} />
    </group>
  )
}
