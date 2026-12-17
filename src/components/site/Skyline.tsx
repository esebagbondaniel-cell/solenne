import { useMemo } from 'react'
import type { SurfaceName } from '../../config/materials'
import { getMaterial } from '../../materials/library'
import { mergeBoxes, type Box } from '../primitives/geometry'

/**
 * A deterministic city in three rings. Buildings start 58 m out so they never
 * crowd the house; towers are taller to the north.
 */
function createCity() {
  let seed = 11
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const city: Record<'city' | 'cityWarm' | 'cityDark', Box[]> = { city: [], cityWarm: [], cityDark: [] }
  const names = Object.keys(city) as (keyof typeof city)[]

  const add = (surface: keyof typeof city, x: number, z: number, w: number, d: number, y0: number, y1: number) =>
    city[surface].push({ x: [x - w / 2, x + w / 2], z: [z - d / 2, z + d / 2], y: [y0, y1] })

  const rings = [
    { count: 44, radius: 58, spread: 10, height: 3, extra: 3, north: 2 },
    { count: 48, radius: 80, spread: 16, height: 4, extra: 6, north: 8 },
    { count: 46, radius: 112, spread: 30, height: 6, extra: 9, north: 18 },
  ]
  for (const ring of rings) {
    for (let i = 0; i < ring.count; i++) {
      const angle = (i / ring.count) * Math.PI * 2 + random() * 0.08
      const radius = ring.radius + random() * ring.spread
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius
      // Leave the street clear
      if (z > 18 && z < 34) continue
      const height = ring.height + random() * ring.extra + Math.max(0, -Math.sin(angle)) * random() * ring.north
      const w = 4 + random() * 5
      const d = 4 + random() * 5
      const surface = names[Math.floor(random() * names.length)]
      add(surface, x, z, w, d, 0, height)
      // Stepped tops and roof plant on the taller buildings
      if (height > 12) add(surface, x, z, w * 0.65, d * 0.65, height, height * (1.1 + random() * 0.15))
      else add('cityDark', x + w * 0.15, z, w * 0.3, d * 0.3, height, height + 0.8)
    }
  }
  return city
}

const city = createCity()

export function Skyline() {
  const meshes = useMemo(
    () => Object.entries(city).map(([surface, boxes]) => ({ surface: surface as SurfaceName, geometry: mergeBoxes(boxes, [3.2, 6.4]) })),
    [],
  )
  return (
    <group>
      {meshes.map(({ surface, geometry }) => (
        <mesh key={surface} geometry={geometry} material={getMaterial(surface)} />
      ))}
    </group>
  )
}
