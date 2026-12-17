import { useMemo } from 'react'
import { DIM } from '../../config/dimensions'
import { fixtureMaterial } from '../../materials/library'
import { Batch, type Parts } from '../primitives/Batch'
import { mergeBoxes, type Box } from '../primitives/geometry'

const { minX, maxX, minZ, maxZ, rim } = DIM.pool
const y = DIM.courtyardLevel

const ring = (inset: number, width: number, height: [number, number]): Box[] => {
  const x0 = minX + inset
  const x1 = maxX - inset
  const z0 = minZ + inset
  const z1 = maxZ - inset
  return [
    { x: [x0, x1], z: [z0, z0 + width], y: height },
    { x: [x0, x1], z: [z1 - width, z1], y: height },
    { x: [x0, x0 + width], z: [z0 + width, z1 - width], y: height },
    { x: [x1 - width, x1], z: [z0 + width, z1 - width], y: height },
  ]
}

const parts: Parts = [
  // Dark recessed base, so the stone coping appears to float
  ...ring(0.08, rim - 0.08, [y, y + 0.11]).map((b): Parts[number] => ['obsidian', b]),
  ...ring(0, rim, [y + 0.11, y + 0.21]).map((b): Parts[number] => ['travertine', b]),
  // Opaque glossy water: it reflects a painted sky, not the live scene
  ['water', { x: [minX + rim, maxX - rim], z: [minZ + rim, maxZ - rim], y: [y, y + 0.14] }],
]

export function Pool() {
  // Thin light line just under the coping
  const light = useMemo(() => mergeBoxes(ring(rim, 0.025, [y + 0.14, y + 0.155])), [])
  return (
    <group>
      <Batch parts={parts} />
      <mesh geometry={light} material={fixtureMaterial} />
    </group>
  )
}
