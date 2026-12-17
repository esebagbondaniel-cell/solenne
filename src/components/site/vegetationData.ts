import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import type { Item } from '../primitives/InstancedItems'

function seeded(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647
}

/** An evenly spread random unit vector. */
function direction(target: THREE.Vector3, random: () => number) {
  const theta = random() * Math.PI * 2
  const u = random() * 2 - 1
  const r = Math.sqrt(1 - u * u)
  return target.set(r * Math.cos(theta), u, r * Math.sin(theta))
}

/** A ball of small leaf triangles (radius about 1). No transparency needed. */
function createLeafCluster() {
  const random = seeded(3)
  const points: number[] = []
  const normals: number[] = []
  const centre = new THREE.Vector3()
  const a = new THREE.Vector3()
  const b = new THREE.Vector3()
  for (let i = 0; i < 170; i++) {
    direction(centre, random).multiplyScalar(0.45 + random() * 0.55)
    direction(a, random).multiplyScalar(0.2)
    b.crossVectors(a, centre).setLength(0.11)
    points.push(
      centre.x + a.x, centre.y + a.y, centre.z + a.z,
      centre.x + b.x, centre.y + b.y, centre.z + b.z,
      centre.x - a.x, centre.y - a.y, centre.z - a.z,
    )
    // Normals point out from the cluster, so it shades like a soft canopy
    const n = centre.clone().add(new THREE.Vector3(0, 0.5, 0)).normalize()
    for (let j = 0; j < 3; j++) normals.push(n.x, n.y, n.z)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3))
  return geometry
}

/** A tuft of thin grass blades, about 1 m tall before scaling. */
function createTuft() {
  const random = seeded(17)
  const blades = Array.from({ length: 16 }, () => {
    const blade = new THREE.ConeGeometry(0.035, 0.6 + random() * 0.4, 3, 1, true)
    blade.translate(0, 0.4, 0)
    blade.rotateZ((random() - 0.5) * 0.9)
    blade.rotateX((random() - 0.5) * 0.9)
    blade.translate((random() - 0.5) * 0.3, 0, (random() - 0.5) * 0.3)
    return blade
  })
  return mergeGeometries(blades)
}

export const leafGeometry = createLeafCluster()
export const tuftGeometry = createTuft()
/** Tapered limb: unit height, narrower at the top */
export const limbGeometry = new THREE.CylinderGeometry(0.7, 1, 1, 7)

export interface Planting {
  limbs: Item[]
  leaves: Item[]
}

const GREENS = ['#54683f', '#61764a', '#4a5f3c', '#718354']
const up = new THREE.Vector3(0, 1, 0)

function limb(from: THREE.Vector3, to: THREE.Vector3, radius: number): Item {
  const direction = to.clone().sub(from)
  const rotation = new THREE.Euler().setFromQuaternion(
    new THREE.Quaternion().setFromUnitVectors(up, direction.clone().normalize()),
  )
  const middle = from.clone().add(to).multiplyScalar(0.5)
  return {
    position: [middle.x, middle.y, middle.z],
    scale: [radius, direction.length(), radius],
    rotation: [rotation.x, rotation.y, rotation.z],
  }
}

export type TreeKind = 'sculptural' | 'broad' | 'column'

/** [kind, x, z, height, canopy radius, ground level] */
export type Tree = [TreeKind, number, number, number, number, number]

export function growTrees(trees: Tree[]): Planting {
  const result: Planting = { limbs: [], leaves: [] }
  trees.forEach(([kind, x, z, height, radius, ground], index) => {
    const random = seeded(101 + index * 37)
    const base = new THREE.Vector3(x, ground, z)
    const clump = (p: THREE.Vector3, r: number, flat: number) =>
      result.leaves.push({
        position: [p.x, p.y, p.z],
        scale: [r, r * flat, r],
        rotation: [random() * 0.4, random() * 6, random() * 0.4],
        color: GREENS[Math.floor(random() * GREENS.length)],
      })

    if (kind === 'column') {
      // Tall slender evergreen
      result.limbs.push(limb(base, new THREE.Vector3(x, ground + height * 0.4, z), 0.09))
      for (let i = 0; i < 7; i++) {
        const t = i / 6
        const r = radius * (1 - Math.abs(t - 0.35) * 0.9)
        clump(new THREE.Vector3(x, ground + height * (0.22 + t * 0.74), z), r, 1.35)
      }
      return
    }

    // Sculptural trees split low into leaning stems with flat cloud canopies
    const stems = kind === 'sculptural' ? 3 : 4
    const fork = new THREE.Vector3(x, ground + height * (kind === 'sculptural' ? 0.18 : 0.42), z)
    result.limbs.push(limb(base, fork, kind === 'sculptural' ? 0.17 : 0.2))
    for (let s = 0; s < stems; s++) {
      const angle = (s / stems) * Math.PI * 2 + random()
      const reach = radius * (0.45 + random() * 0.35)
      const rise = height * (0.72 + (s / stems) * 0.28)
      const bend = new THREE.Vector3(x + Math.cos(angle) * reach * 0.35, ground + rise * 0.62, z + Math.sin(angle) * reach * 0.35)
      const tip = new THREE.Vector3(x + Math.cos(angle) * reach, ground + rise, z + Math.sin(angle) * reach)
      result.limbs.push(limb(fork, bend, 0.09), limb(bend, tip, 0.06))
      const count = kind === 'sculptural' ? 3 : 4
      for (let i = 0; i < count; i++) {
        const offset = new THREE.Vector3((random() - 0.5) * radius, (random() - 0.3) * radius * 0.45, (random() - 0.5) * radius)
        clump(tip.clone().add(offset), radius * (0.42 + random() * 0.22), kind === 'sculptural' ? 0.45 : 0.75)
      }
    }
  })
  return result
}

/** Scatter grass tufts or low shrubs inside a rectangle. */
export function scatter(
  x: [number, number], z: [number, number], y: number, count: number, size: number, seed: number,
  colors: string[] = GREENS,
): Item[] {
  const random = seeded(seed * 911 + 13)
  return Array.from({ length: count }, (): Item => {
    const s = size * (0.7 + random() * 0.6)
    return {
      position: [x[0] + random() * (x[1] - x[0]), y, z[0] + random() * (z[1] - z[0])],
      scale: [s, s, s],
      rotation: [0, random() * 6, 0],
      color: colors[Math.floor(random() * colors.length)],
    }
  })
}
