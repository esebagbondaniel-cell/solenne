import { DIM } from '../../config/dimensions'
import type { SurfaceName } from '../../config/materials'
import { getMaterial } from '../../materials/library'
import { InstancedItems, unitBox, type Item } from '../primitives/InstancedItems'
import { FURNITURE } from './furnitureData'

// One instanced mesh per material
const groups = new Map<SurfaceName, Item[]>()
for (const [surface, x, z, w, h, d, lift = 0] of FURNITURE) {
  const list = groups.get(surface) ?? []
  list.push({ position: [x, DIM.floorLevel + lift + h / 2, z], scale: [w, h, d] })
  groups.set(surface, list)
}

export function Furniture() {
  return (
    <group>
      {[...groups].map(([surface, items]) => (
        <InstancedItems key={surface} items={items} geometry={unitBox} material={getMaterial(surface)} />
      ))}
    </group>
  )
}
