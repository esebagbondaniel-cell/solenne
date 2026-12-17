import { DIM } from '../../config/dimensions'
import { Slab } from '../primitives/Block'

const { plot } = DIM

export function Ground() {
  return (
    <group>
      <Slab x={[-170, 170]} z={[-170, 170]} y={[-0.4, -0.06]} surface="cityGround" castShadow={false} />
      <Slab x={[plot.minX, plot.maxX]} z={[plot.minZ, plot.maxZ]} y={[-0.06, 0]} surface="lawn" castShadow={false} />
    </group>
  )
}
