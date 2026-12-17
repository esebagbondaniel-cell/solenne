import { useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'

export interface Item {
  position: [number, number, number]
  scale: [number, number, number]
  rotation?: [number, number, number]
  /** Tint multiplied with the material colour, for natural variation */
  color?: string
}

interface Props {
  items: Item[]
  geometry: THREE.BufferGeometry
  material: THREE.Material
  castShadow?: boolean
  receiveShadow?: boolean
}

const dummy = new THREE.Object3D()
const tint = new THREE.Color()

/** Draws many copies of one shape in a single draw call. */
export function InstancedItems({ items, geometry, material, castShadow = true, receiveShadow = true }: Props) {
  const ref = useRef<THREE.InstancedMesh>(null)

  useLayoutEffect(() => {
    const mesh = ref.current!
    items.forEach((item, i) => {
      dummy.position.set(...item.position)
      dummy.scale.set(...item.scale)
      dummy.rotation.set(...(item.rotation ?? [0, 0, 0]))
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
      if (item.color) mesh.setColorAt(i, tint.set(item.color))
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [items, geometry])

  return (
    <instancedMesh
      ref={ref}
      args={[geometry, material, items.length]}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    />
  )
}

export const unitBox = new THREE.BoxGeometry(1, 1, 1)
