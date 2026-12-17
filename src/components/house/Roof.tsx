import { useMemo } from 'react'
import { fixtureMaterial } from '../../materials/library'
import { Batch } from '../primitives/Batch'
import { mergeBoxes } from '../primitives/geometry'
import { buildRoof, HOUSE_PANELS } from './roofData'

// Lights go on the edges facing north, south or into the courtyard
const house = buildRoof(HOUSE_PANELS, (e) => e.axis === 'x' || Math.abs(e.at) < 7)

export function Roof() {
  const lights = useMemo(() => mergeBoxes(house.lights), [])
  return (
    <group>
      <Batch parts={house.parts} />
      <mesh geometry={lights} material={fixtureMaterial} />
    </group>
  )
}
