import { DIM } from '../../config/dimensions'
import { WALLS, type Wall } from '../../config/plan'
import type { Box, Range } from '../primitives/geometry'
import type { Parts } from '../primitives/Batch'

const { house, floorLevel: f } = DIM

/** An exterior wall knows which way it faces: +1 or -1 along the other axis. */
export function outwardSign(wall: Wall) {
  if (wall.axis === 'x') return wall.at < house.minZ + 1 ? -1 : wall.at > house.maxZ - 1 ? 1 : 0
  return wall.at < house.minX + 1 ? -1 : wall.at > house.maxX - 1 ? 1 : 0
}

/** A box placed against the outer face of a wall. `depth` is measured outwards. */
export function onFace(wall: Wall, along: Range, y: Range, depth: Range): Box {
  const sign = outwardSign(wall)
  const face = wall.at + (sign * wall.thickness) / 2
  const a = face + sign * depth[0]
  const b = face + sign * depth[1]
  const across = [Math.min(a, b), Math.max(a, b)] as const
  return wall.axis === 'x' ? { x: along, y, z: across } : { z: along, y, x: across }
}

export const EXTERIOR = WALLS.filter((w) => outwardSign(w) !== 0)

export const facade: Parts = []

for (const wall of EXTERIOR) {
  const length = wall.to - wall.from
  const top = f + wall.height

  // Recessed shadow gap between the plinth and the wall or window
  facade.push(['obsidian', onFace(wall, [wall.from, wall.to], [f - 0.09, f + 0.03], [0, 0.012])])

  if (wall.kind === 'glass') {
    // Deep bronze surround, so each window reads as recessed
    facade.push(
      ['bronze', onFace(wall, [wall.from - 0.08, wall.to + 0.08], [top - 0.1, top], [-0.05, 0.26])],
      ['bronze', onFace(wall, [wall.from - 0.08, wall.to + 0.08], [f, f + 0.06], [-0.05, 0.26])],
      ['bronze', onFace(wall, [wall.from - 0.08, wall.from], [f, top], [-0.05, 0.26])],
      ['bronze', onFace(wall, [wall.to, wall.to + 0.08], [f, top], [-0.05, 0.26])],
    )
    continue
  }

  if (wall.surface === 'travertine') {
    // Raised stone panels with open joints between them
    const bays = Math.max(1, Math.round(length / 1.3))
    for (let i = 0; i < bays; i++) {
      const from = wall.from + (length * i) / bays + 0.02
      const to = wall.from + (length * (i + 1)) / bays - 0.02
      facade.push(['travertine', onFace(wall, [from, to], [f + 0.06, top - 0.14], [0, 0.07])])
    }
    facade.push(['graphite', onFace(wall, [wall.from, wall.to], [f + 0.03, top], [0, 0.008])])
  } else if (length > 1) {
    // Concrete volumes get a projecting frame around a recessed field
    facade.push(
      ['concrete', onFace(wall, [wall.from, wall.from + 0.22], [f + 0.06, top], [0, 0.16])],
      ['concrete', onFace(wall, [wall.to - 0.22, wall.to], [f + 0.06, top], [0, 0.16])],
      ['concrete', onFace(wall, [wall.from + 0.22, wall.to - 0.22], [top - 0.35, top], [0, 0.16])],
    )
  }
}

/** Vertical oak screens: [wall axis position, from, to] along the west and east faces. */
const SCREENS: { x: number; z: Range }[] = [
  // Each shades part of a bedroom window and can be imagined sliding
  { x: house.minX - 0.36, z: [-11.3, -9.6] },
  { x: house.minX - 0.36, z: [-3.1, -1.5] },
  { x: house.minX - 0.36, z: [3.1, 4.7] },
  { x: house.minX - 0.36, z: [9.4, 11] },
  { x: house.maxX + 0.36, z: [-11, -9.1] },
  { x: house.maxX + 0.36, z: [1.4, 5.4] },
]

for (const screen of SCREENS) {
  const top = f + DIM.wall.height - 0.05
  for (let z = screen.z[0]; z < screen.z[1]; z += 0.17) {
    facade.push(['oak', { x: [screen.x - 0.06, screen.x + 0.06], y: [f + 0.08, top], z: [z, z + 0.055] }])
  }
  for (const y of [f + 0.02, top]) {
    facade.push(['bronze', { x: [screen.x - 0.07, screen.x + 0.07], y: [y, y + 0.07], z: [screen.z[0] - 0.03, screen.z[1]] }])
  }
}
