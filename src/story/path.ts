import * as THREE from 'three'
import { STOPS, type Waypoint } from './journey'

const HOUSE = STOPS.findIndex((s) => s.id === 'courtyard-eye')

interface Leg {
  curve: THREE.CatmullRomCurve3
  /** Distance travelled at each waypoint, from 0 to 1 */
  marks: number[]
  yaw: number[]
  pitch: number[]
  fov: number[]
}

export interface Pose {
  position: THREE.Vector3
  yaw: number
  pitch: number
  fov: number
}

function buildLeg(points: Waypoint[], aspect: number): Leg {
  const pull = Math.max(1, Math.min(2.2, 1.3 / Math.max(0.4, aspect)))
  const positions = points.map((w) => {
    const target = new THREE.Vector3(...w.target)
    const position = new THREE.Vector3(...w.position)
    return w.outdoor ? position.sub(target).multiplyScalar(pull).add(target) : position
  })
  const marks = [0]
  for (let i = 1; i < positions.length; i++) marks.push(marks[i - 1] + positions[i].distanceTo(positions[i - 1]))
  const total = marks[marks.length - 1] || 1
  const yaw: number[] = []
  const pitch: number[] = []
  points.forEach((w, i) => {
    const d = new THREE.Vector3(...w.target).sub(new THREE.Vector3(...w.position))
    let angle = Math.atan2(-d.x, -d.z)
    // Always turn the short way round
    if (i > 0) angle = yaw[i - 1] + Math.atan2(Math.sin(angle - yaw[i - 1]), Math.cos(angle - yaw[i - 1]))
    yaw.push(angle)
    pitch.push(Math.atan2(d.y, Math.hypot(d.x, d.z)))
  })
  // Interior lenses widen a little on portrait screens
  const fov = points.map((w) => w.fov + (aspect < 0.9 && !w.outdoor ? 10 : 0))
  return {
    curve: new THREE.CatmullRomCurve3(positions, false, 'centripetal'),
    marks: marks.map((m) => m / total),
    yaw,
    pitch,
    fov,
  }
}

/** Returns a function giving the camera pose at journey position u (0 = first stop). */
export function createPath(aspect: number) {
  const legs = STOPS.slice(1).map((stop, i) => buildLeg([STOPS[i].shot, ...stop.via, stop.shot], aspect))

  return (u: number, pose: Pose) => {
    const index = Math.min(legs.length - 1, Math.max(0, Math.floor(u)))
    const t = THREE.MathUtils.clamp(u - index, 0, 1)
    const { curve, marks, yaw, pitch, fov } = legs[index]
    let k = 0
    while (k < marks.length - 2 && t > marks[k + 1]) k++
    const f = THREE.MathUtils.clamp((t - marks[k]) / (marks[k + 1] - marks[k] || 1), 0, 1)
    curve.getPoint((k + f) / (marks.length - 1), pose.position)
    pose.yaw = THREE.MathUtils.lerp(yaw[k], yaw[k + 1], f)
    pose.pitch = THREE.MathUtils.lerp(pitch[k], pitch[k + 1], f)
    pose.fov = THREE.MathUtils.lerp(fov[k], fov[k + 1], f)
    return pose
  }
}

const ramp = (u: number, from: number, to: number) => THREE.MathUtils.smoothstep(u, from, to)

/** How far up the roof travels, in metres */
export const ROOF_RISE = 34

/** 0 = roof in place, 1 = lifted away. Only the courtyard reveal removes it. */
export function roofLift(u: number) {
  // Lifts as the camera rises out of the courtyard; settles again once it is back inside
  return ramp(u, HOUSE - 0.04, HOUSE + 0.34) * (1 - ramp(u, HOUSE + 1.6, HOUSE + 1.8))
}

/** 0 = closed, 1 = open. Opens on the way from the approach into the courtyard. */
export function doorOpen(u: number) {
  return ramp(u, HOUSE - 1.02, HOUSE - 0.7) * (1 - ramp(u, HOUSE + 0.5, HOUSE + 1))
}

/** Shared between the scroll controller (outside the canvas) and the camera (inside). */
export interface Journey {
  u: number
  invalidate: () => void
}
