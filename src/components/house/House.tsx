import { Columns } from './Columns'
import { Entrance } from './Entrance'
import { Facade } from './Facade'
import { Foundation } from './Foundation'
import { Glazing } from './Glazing'
import { Roof } from './Roof'
import { Walls } from './Walls'

export function House({ showRoof = true }: { showRoof?: boolean }) {
  return (
    <group>
      <Foundation />
      <Walls />
      <Facade />
      <Glazing />
      <Columns />
      <Entrance />
      <group name="roof-layer" visible={showRoof}>
        <Roof />
      </group>
    </group>
  )
}
