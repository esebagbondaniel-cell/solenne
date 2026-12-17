import { memo } from 'react'
import { Furniture } from '../furniture/Furniture'
import { House } from '../house/House'
import { Courtyard } from '../site/Courtyard'
import { Ground } from '../site/Ground'
import { Landscape } from '../site/Landscape'
import { Parking } from '../site/Parking'
import { Skyline } from '../site/Skyline'
import { Fixtures } from './Fixtures'

/** memo: changing chapter text must not re-render the whole 3D tree */
export const Model = memo(function Model({ showRoof = true }: { showRoof?: boolean }) {
  return (
    <group>
      <Ground />
      <House showRoof={showRoof} />
      <Courtyard />
      <Landscape />
      <Parking showRoof={showRoof} />
      <Furniture />
      <Fixtures showRoof={showRoof} />
      <Skyline />
    </group>
  )
})
