import { useEffect, useMemo } from 'react'
import type { SurfaceName } from '../../config/materials'
import { getMaterial } from '../../materials/library'
import { boxGeometry, type Range } from './geometry'

type Vec3 = [number, number, number]

interface SlabProps {
  x: Range
  z: Range
  /** Bottom and top heights */
  y: Range
  surface: SurfaceName
  castShadow?: boolean
}

/** A box described by its edges, which is easier to read for floors and roofs. */
export function Slab({ x, z, y, surface, castShadow = true }: SlabProps) {
  const [x0, x1] = x
  const [y0, y1] = y
  const [z0, z1] = z
  const geometry = useMemo(() => boxGeometry({ x: [x0, x1], y: [y0, y1], z: [z0, z1] }), [x0, x1, y0, y1, z0, z1])
  useEffect(() => () => geometry.dispose(), [geometry])
  return <mesh geometry={geometry} material={getMaterial(surface)} castShadow={castShadow} receiveShadow />
}

export function Block({ size, position, surface, castShadow }: { size: Vec3; position: Vec3; surface: SurfaceName; castShadow?: boolean }) {
  const edge = (i: number): Range => [position[i] - size[i] / 2, position[i] + size[i] / 2]
  return <Slab x={edge(0)} y={edge(1)} z={edge(2)} surface={surface} castShadow={castShadow} />
}
