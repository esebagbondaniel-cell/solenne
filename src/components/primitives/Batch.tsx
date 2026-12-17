import { useMemo } from 'react'
import type { SurfaceName } from '../../config/materials'
import { getMaterial } from '../../materials/library'
import { mergeBoxes, type Box } from './geometry'

export type Parts = [SurfaceName, Box][]

/** Collects boxes and draws one mesh per material. `parts` must be a constant. */
export function Batch({ parts, castShadow = true }: { parts: Parts; castShadow?: boolean }) {
  const meshes = useMemo(() => {
    const bySurface = new Map<SurfaceName, Box[]>()
    for (const [surface, box] of parts) {
      const list = bySurface.get(surface)
      if (list) list.push(box)
      else bySurface.set(surface, [box])
    }
    return [...bySurface].map(([surface, boxes]) => ({ surface, geometry: mergeBoxes(boxes) }))
  }, [parts])

  return (
    <group>
      {meshes.map(({ surface, geometry }) => (
        <mesh key={surface} geometry={geometry} material={getMaterial(surface)} castShadow={castShadow} receiveShadow />
      ))}
    </group>
  )
}
