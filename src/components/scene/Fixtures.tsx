import * as THREE from 'three'
import { DIM } from '../../config/dimensions'
import { fixtureMaterial, getGlow, getMaterial } from '../../materials/library'
import { EXTERIOR, outwardSign } from '../house/facadeData'
import { InstancedItems, unitBox, type Item } from '../primitives/InstancedItems'

const f = DIM.floorLevel
const c = DIM.courtyardLevel
const flat = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)
const upright = new THREE.PlaneGeometry(1, 1)

/* Light patches: faked, so there is no per-lamp rendering cost */
const spots: Item[] = []
const spot = (x: number, y: number, z: number, w: number, d = w) =>
  spots.push({ position: [x, y, z], scale: [w, 1, d] })

/* Vertical washes on walls: one upright plane per uplight */
const washes: Item[] = []
const lamps: Item[] = []
const posts: Item[] = []

const lamp = (x: number, y: number, z: number, w = 0.16, h = 0.04, d = 0.16) =>
  lamps.push({ position: [x, y, z], scale: [w, h, d] })

// Bollards along the entry path and the driveway
for (let z = 13.6; z <= 19.6; z += 1.5) {
  for (const x of [-1.6, 1.6, 6.75]) {
    posts.push({ position: [x, 0.25, z], scale: [0.09, 0.5, 0.09] })
    lamp(x, 0.53, z, 0.13, 0.06, 0.13)
    spot(x, 0.07, z, 1.5)
  }
}

// Facade uplights on the solid stone and concrete walls
for (const wall of EXTERIOR) {
  if (wall.kind === 'glass' || wall.to - wall.from < 1) continue
  const sign = outwardSign(wall)
  const count = Math.max(1, Math.round((wall.to - wall.from) / 2.4))
  for (let i = 0; i < count; i++) {
    const along = wall.from + ((wall.to - wall.from) * (i + 0.5)) / count
    const out = wall.at + sign * (wall.thickness / 2 + 0.19)
    const x = wall.axis === 'x' ? along : out
    const z = wall.axis === 'x' ? out : along
    // Skip the entrance, which has its own fins and blades
    if (wall.axis === 'x' && sign === 1 && Math.abs(x) < 6) continue
    washes.push({
      position: [x, f + 1.35, z],
      scale: [1.3, 2.7, 1],
      rotation: [0, wall.axis === 'x' ? 0 : Math.PI / 2, 0],
    })
    lamp(x, 0.06, z)
    spot(x, 0.08, z, 1)
  }
}

// Entrance: blades, canopy and threshold
for (const x of [-2.5, 2.5]) washes.push({ position: [x, 1.8, 12.1], scale: [1.8, 3.4, 1], rotation: [0, Math.PI / 2, 0] })
for (const x of [-1.4, 0, 1.4]) lamp(x, f + 3.09, 12.2, 0.18, 0.02, 0.18)
spot(0, 0.42, 11.5, 4, 1.6)
spot(0, 0.06, 13.2, 4)

// Courtyard: uplit trees, seat strips and bed lights
spot(4.45, c + 0.13, -1.5, 3)
spot(-4.75, c + 0.13, 3.2, 2)
for (const [x, z] of [[4.45, -1.5], [-4.75, 3.2], [4.4, 1.4], [4.4, -3.4], [-4.8, 0], [-4.8, -3]]) lamp(x, c + 0.14, z)
lamp(-3.72, c + 0.32, 0, 0.025, 0.025, 3.8)
spot(-3.5, c + 0.07, 0, 1.4, 4.4)
lamp(-1, c + 0.39, -3.17, 2.8, 0.025, 0.025)
spot(-1, c + 0.08, -3, 3.6, 1.4)

// Warm interior light on the floors
for (const [x, z, size] of [
  [-1.1, -8.5, 7], [6.5, -8.5, 4.5], [11.3, -8.5, 4.5], [8, 0, 5], [0, 8, 5],
  [-7, -5, 3], [-7, 3, 3], [-7, 9, 3],
  [-11.5, -9.2, 4], [-11.5, -1, 3.5], [-11.5, 5.2, 3.5], [-11.5, 9.1, 3.5],
]) spot(x, f + 0.035, z, size)

/* Pendants hang from the ceiling, so they hide with the roof */
const pendants: Item[] = [
  { position: [6.5, f + 2.3, -8.5], scale: [0.12, 0.08, 2.4] },
  { position: [11, f + 2.3, -8.6], scale: [0.12, 0.08, 2.2] },
  { position: [-1.1, f + 2.9, -8.5], scale: [1.6, 0.08, 0.12] },
]
const pendantGlow: Item[] = pendants.map(({ position: [x, y, z], scale: [w, , d] }) => ({
  position: [x, y - 0.05, z],
  scale: [w * 0.8, 0.015, d * 0.96],
}))
const cords: Item[] = pendants.map(({ position: [x, y, z] }) => ({
  position: [x, (y + f + DIM.wall.livingHeight) / 2, z],
  scale: [0.015, f + DIM.wall.livingHeight - y, 0.015],
}))

const PENDANT_BODIES: Item[] = [...pendants, ...cords]

export function Fixtures({ showRoof }: { showRoof: boolean }) {
  const bronze = getMaterial('bronze')
  return (
    <group>
      <InstancedItems items={posts} geometry={unitBox} material={bronze} />
      <InstancedItems items={lamps} geometry={unitBox} material={fixtureMaterial} castShadow={false} receiveShadow={false} />
      <InstancedItems items={spots} geometry={flat} material={getGlow('spot')} castShadow={false} receiveShadow={false} />
      <InstancedItems items={washes} geometry={upright} material={getGlow('wash')} castShadow={false} receiveShadow={false} />
      <group name="roof-layer" visible={showRoof}>
        <InstancedItems items={PENDANT_BODIES} geometry={unitBox} material={bronze} castShadow={false} />
        <InstancedItems items={pendantGlow} geometry={unitBox} material={fixtureMaterial} castShadow={false} receiveShadow={false} />
      </group>
    </group>
  )
}
