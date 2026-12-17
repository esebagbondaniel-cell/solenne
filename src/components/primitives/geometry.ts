import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export type Range = readonly [number, number]

export interface Box {
  x: Range
  y: Range
  z: Range
}

/**
 * Builds a box in world position. Texture coordinates come from world
 * positions, so joints and grain line up across neighbouring pieces.
 */
export function boxGeometry({ x, y, z }: Box, tile: [number, number] = [2, 2]) {
  const geometry = new THREE.BoxGeometry(x[1] - x[0], y[1] - y[0], z[1] - z[0])
  geometry.translate((x[0] + x[1]) / 2, (y[0] + y[1]) / 2, (z[0] + z[1]) / 2)
  const { position, normal, uv } = geometry.attributes
  for (let i = 0; i < position.count; i++) {
    const nx = Math.abs(normal.getX(i))
    const ny = Math.abs(normal.getY(i))
    const u = nx > 0.5 ? position.getZ(i) : position.getX(i)
    const v = ny > 0.5 ? position.getZ(i) : position.getY(i)
    uv.setXY(i, u / tile[0], v / tile[1])
  }
  return geometry
}

/** Many boxes of one material become a single draw call. */
export function mergeBoxes(boxes: Box[], tile?: [number, number]) {
  const parts = boxes.map((box) => boxGeometry(box, tile))
  const merged = mergeGeometries(parts)
  parts.forEach((part) => part.dispose())
  return merged
}
