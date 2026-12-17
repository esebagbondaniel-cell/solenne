import { DIM } from '../../config/dimensions'
import { Batch, type Parts } from '../primitives/Batch'

const f = DIM.floorLevel
const front = DIM.house.maxZ
const hinge: [number, number, number] = [-0.85, 0, front - 0.14]

const leaf: Parts = [
  ['oak', { x: [-0.85, 1.1], y: [f, f + 3], z: [front - 0.2, front - 0.08] }],
  ['bronze', { x: [0.72, 0.8], y: [f + 0.6, f + 2.3], z: [front - 0.04, front + 0.03] }],
]

/** The front door, hinged so the cinematic tour can open it. Closed otherwise. */
export function Door() {
  return (
    <group name="front-door" position={hinge}>
      <group position={[-hinge[0], 0, -hinge[2]]}>
        <Batch parts={leaf} />
      </group>
    </group>
  )
}
