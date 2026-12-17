import { DIM } from '../../config/dimensions'
import { ROOMS, WALLS, type Room, type Wall } from '../../config/plan'

/** Everything here is derived from plan.ts, dimensions.ts and the 3D model's own coordinates. */

export const roomAt = (x: number, z: number): Room | undefined => ROOMS.find((r) => x >= r.x[0] && x <= r.x[1] && z >= r.z[0] && z <= r.z[1])

export type DoorKind = 'hinged' | 'sliding' | 'opening' | 'front'

export interface Door {
  kind: DoorKind
  axis: 'x' | 'z'
  at: number
  from: number
  to: number
  /** Hinge point, closed leaf end and open leaf end (hinged and front doors) */
  hinge?: [number, number]
  closed?: [number, number]
  open?: [number, number]
  radius?: number
}

const isGlass = (w: Wall) => w.kind === 'glass'

/**
 * Doorways are the gaps between wall segments on the same line.
 * Swing direction is NOT in the 3D model (only the front door has a leaf), so it
 * follows a simple rule: swing into the quieter room, hinge at the lower end.
 */
export function findDoors(): Door[] {
  const lines = new Map<string, Wall[]>()
  for (const w of WALLS) {
    const key = `${w.axis}:${w.at.toFixed(3)}`
    lines.set(key, [...(lines.get(key) ?? []), w])
  }
  const doors: Door[] = []
  for (const walls of lines.values()) {
    const sorted = [...walls].sort((a, b) => a.from - b.from)
    for (let i = 0; i < sorted.length - 1; i++) {
      const a = sorted[i]
      const b = sorted[i + 1]
      const gap = b.from - a.to
      if (gap < 0.7 || gap > 2.6) continue
      const { axis, at } = a
      const mid = (a.to + b.from) / 2
      // Front door: modelled as an oak leaf hinged at x = -0.85
      if (axis === 'x' && at > 10 && Math.abs(mid) < 0.3) {
        doors.push({ kind: 'front', axis, at, from: a.to, to: b.from, hinge: [-0.85, at], closed: [1.1, at], open: [-0.85, at - 1.95], radius: 1.95 })
        continue
      }
      const sliding = isGlass(a) && isGlass(b)
      const kind: DoorKind = sliding ? 'sliding' : gap > 1.5 ? 'opening' : 'hinged'
      const door: Door = { kind, axis, at, from: a.to, to: b.from }
      if (kind === 'hinged') {
        const probe = (side: number) => (axis === 'x' ? roomAt(mid, at + side * 0.6) : roomAt(at + side * 0.6, mid))
        const neg = probe(-1)
        const pos = probe(1)
        const area = (r?: Room) => (r ? (r.x[1] - r.x[0]) * (r.z[1] - r.z[0]) : Infinity)
        const quiet = (r?: Room) => r && r.zone !== 'circulation'
        let side = 1
        if (neg && !pos) side = -1
        else if (neg && pos) side = quiet(neg) && !quiet(pos) ? -1 : quiet(pos) && !quiet(neg) ? 1 : area(neg) < area(pos) ? -1 : 1
        const lo = a.to
        const hi = b.from
        const w = hi - lo
        if (axis === 'x') {
          door.hinge = [lo, at]
          door.closed = [hi, at]
          door.open = [lo, at + side * w]
        } else {
          door.hinge = [at, lo]
          door.closed = [at, hi]
          door.open = [at + side * w, lo]
        }
        door.radius = w
      }
      doors.push(door)
    }
  }
  return doors
}

export const DOORS = findDoors()

/** Surface finish drawn on each floor. */
export function finishOf(r: Room): 'oak' | 'travertine' | 'tile' | 'concrete' {
  if (/Bath|Powder/.test(r.name)) return 'tile'
  if (r.zone === 'private' && !/Gallery/.test(r.name)) return 'oak'
  if (r.zone === 'service') return /Mud|Laundry|Pantry|Service/.test(r.name) ? 'concrete' : 'tile'
  return 'travertine'
}

export const WORLD = { x: -18, z: -19.6, w: 35.5, h: 40 }
export const HOUSE = DIM.house
