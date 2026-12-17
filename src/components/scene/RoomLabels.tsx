import { Html } from '@react-three/drei'
import { DIM } from '../../config/dimensions'
import { ROOMS, roomArea } from '../../config/plan'

const EXTRAS: [string, number, number][] = [
  ['Courtyard & Pool', 0, 0],
  ['Outdoor Terrace', 4, -14],
  ['Covered Parking', 10.5, 14.5],
]

const style = 'pointer-events-none select-none rounded bg-obsidian/75 px-1.5 py-0.5 text-center text-[10px] leading-tight whitespace-nowrap text-ivory'

export function RoomLabels() {
  const y = DIM.floorLevel + 0.5
  return (
    <group>
      {ROOMS.map((r) => (
        <Html key={r.name} center zIndexRange={[5, 0]} position={[(r.x[0] + r.x[1]) / 2, y, (r.z[0] + r.z[1]) / 2]}>
          <div className={style}>
            {r.name}
            <span className="block opacity-70">{Math.round(roomArea(r))} m²</span>
          </div>
        </Html>
      ))}
      {EXTRAS.map(([name, x, z]) => (
        <Html key={name} center zIndexRange={[5, 0]} position={[x, y, z]}>
          <div className={style}>{name}</div>
        </Html>
      ))}
    </group>
  )
}
