import { useMemo } from 'react'
import * as THREE from 'three'
import { DIM } from '../../config/dimensions'
import { fixtureMaterial, getMaterial } from '../../materials/library'
import { Batch, type Parts } from '../primitives/Batch'
import { mergeBoxes } from '../primitives/geometry'
import { InstancedItems, type Item } from '../primitives/InstancedItems'
import { buildRoof } from '../house/roofData'

const p = DIM.parking
const wheelGeometry = new THREE.CylinderGeometry(0.34, 0.34, 0.25, 12)
const CARS = [8.8, 12.2]

const wheels: Item[] = CARS.flatMap((x) =>
  [-1.4, 1.4].flatMap((dz) =>
    [-0.85, 0.85].map((dx): Item => ({
      position: [x + dx, 0.37, 14.4 + dz],
      scale: [1, 1, 1],
      rotation: [0, 0, Math.PI / 2],
    })),
  ),
)

const bodies: Parts = CARS.flatMap((x): Parts => [
  ['graphite', { x: [x - 0.92, x + 0.92], y: [0.4, 0.98], z: [12.2, 16.6] }],
  ['obsidian', { x: [x - 0.85, x + 0.85], y: [0.98, 1.48], z: [13.2, 15.3] }],
  ['graphite', { x: [x - 0.8, x + 0.8], y: [1.48, 1.54], z: [13.45, 15.05] }],
])

const carport = buildRoof([{ x: [p.minX, p.maxX], z: [p.minZ, p.maxZ], base: p.roofHeight }], (e) => e.axis === 'z')

export function Parking({ showRoof = true }: { showRoof?: boolean }) {
  const lights = useMemo(() => mergeBoxes(carport.lights), [])
  return (
    <group>
      <Batch parts={bodies} />
      <InstancedItems items={wheels} geometry={wheelGeometry} material={getMaterial('obsidian')} />
      <group name="roof-layer" visible={showRoof}>
        <Batch parts={carport.parts} />
        <mesh geometry={lights} material={fixtureMaterial} />
      </group>
    </group>
  )
}
