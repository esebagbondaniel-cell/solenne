import { DIM } from '../../config/dimensions'
import { Slab } from '../primitives/Block'

const { house, courtyard, floorLevel, courtyardLevel, terrace } = DIM

/** The plinth and floor form a ring around the courtyard. */
const RING: { x: [number, number]; z: [number, number] }[] = [
  { x: [house.minX, courtyard.minX], z: [house.minZ, house.maxZ] },
  { x: [courtyard.maxX, house.maxX], z: [house.minZ, house.maxZ] },
  { x: [courtyard.minX, courtyard.maxX], z: [house.minZ, courtyard.minZ] },
  { x: [courtyard.minX, courtyard.maxX], z: [courtyard.maxZ, house.maxZ] },
]

export function Foundation() {
  return (
    <group>
      {RING.map((part, i) => (
        <group key={i}>
          <Slab x={part.x} z={part.z} y={[0, floorLevel - 0.08]} surface="plinth" />
          <Slab x={part.x} z={part.z} y={[floorLevel - 0.08, floorLevel]} surface="floor" />
        </group>
      ))}
      <Slab x={[courtyard.minX, courtyard.maxX]} z={[courtyard.minZ, courtyard.maxZ]} y={[0, courtyardLevel]} surface="paving" />
      <Slab x={[terrace.minX, terrace.maxX]} z={[terrace.minZ, terrace.maxZ]} y={[0, floorLevel - 0.05]} surface="paving" />
    </group>
  )
}
