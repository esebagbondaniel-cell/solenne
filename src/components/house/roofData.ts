import { DIM } from '../../config/dimensions'
import type { Box, Range } from '../primitives/geometry'
import type { Parts } from '../primitives/Batch'

export interface Panel {
  x: Range
  z: Range
  base: number
}

interface Edge {
  /** The axis the edge runs along */
  axis: 'x' | 'z'
  at: number
  from: number
  to: number
  /** Which way is outwards on the other axis */
  out: 1 | -1
}

/** Edges not touching another panel at the same height: only these get a fascia. */
function exposedEdges(panel: Panel, all: Panel[]): Edge[] {
  const result: Edge[] = []
  for (const axis of ['x', 'z'] as const) {
    const other = axis === 'x' ? 'z' : 'x'
    for (const out of [-1, 1] as const) {
      const at = panel[other][out === -1 ? 0 : 1]
      let spans: [number, number][] = [[panel[axis][0], panel[axis][1]]]
      for (const q of all) {
        if (q === panel || q.base !== panel.base) continue
        const probe = at + out * 0.01
        if (probe <= q[other][0] || probe >= q[other][1]) continue
        const [a, b] = q[axis]
        spans = spans.flatMap(([from, to]): [number, number][] => {
          if (b <= from || a >= to) return [[from, to]]
          const left: [number, number][] = a > from ? [[from, a]] : []
          return b < to ? [...left, [b, to]] : left
        })
      }
      for (const [from, to] of spans) result.push({ axis, at, from, to, out })
    }
  }
  return result
}

/** A strip along an edge. `depth` is measured outwards from the edge. */
function strip(e: Edge, y: Range, depth: Range, extend = 0): Box {
  const a = e.at + e.out * depth[0]
  const b = e.at + e.out * depth[1]
  const across = [Math.min(a, b), Math.max(a, b)] as const
  const along = [e.from - extend, e.to + extend] as const
  return e.axis === 'x' ? { x: along, y, z: across } : { z: along, y, x: across }
}

/**
 * Layers from bottom to top: oak soffit, bronze drip edge, recessed shadow
 * gap, ivory fascia, bronze coping, with a gravel deck inside.
 */
export function buildRoof(panels: Panel[], lit: (e: Edge) => boolean) {
  const parts: Parts = []
  const lights: Box[] = []
  for (const panel of panels) {
    const { x, z, base: b } = panel
    parts.push(
      ['oak', { x, z, y: [b, b + 0.03] }],
      ['graphite', { x, z, y: [b + 0.03, b + 0.27] }],
      ['roof', { x, z, y: [b + 0.27, b + 0.3] }],
    )
    for (const e of exposedEdges(panel, panels)) {
      parts.push(
        ['bronze', strip(e, [b - 0.015, b + 0.06], [-0.04, 0.08], 0.02)],
        ['fascia', strip(e, [b + 0.12, b + 0.34], [-0.04, 0.08], 0.02)],
        ['bronze', strip(e, [b + 0.34, b + 0.38], [-0.14, 0.11], 0.04)],
      )
      // Recessed linear light set back under the soffit
      if (lit(e) && e.to - e.from > 1.5) lights.push(strip(e, [b - 0.012, b + 0.005], [-0.34, -0.28], -0.45))
    }
  }
  return { parts, lights }
}

const { house, courtyard, roof, wall, floorLevel } = DIM
const o = roof.overhang
const c = roof.courtyardOverhang
const low = floorLevel + wall.height
const high = floorLevel + wall.livingHeight

/**
 * Flat floating roofs. The living pavilion is 0.7 m higher than the other
 * wings and reaches over the terrace. Panels never overlap, to avoid flicker.
 */
export const HOUSE_PANELS: Panel[] = [
  // Bedroom wing (two pieces so it stops at the living room wall)
  { x: [house.minX - o, courtyard.minX], z: [house.minZ - o, courtyard.minZ + c], base: low },
  { x: [house.minX - o, courtyard.minX + c], z: [courtyard.minZ + c, house.maxZ + o], base: low },
  // East wing
  { x: [courtyard.maxX - c, house.maxX + o], z: [courtyard.minZ + c, house.maxZ + o], base: low },
  // Arrival wing
  { x: [courtyard.minX + c, courtyard.maxX - c], z: [courtyard.maxZ - c, house.maxZ + o], base: low },
  // Living pavilion
  { x: [courtyard.minX, house.maxX + o], z: [DIM.terrace.minZ + 1.6, courtyard.minZ + c], base: high },
]
