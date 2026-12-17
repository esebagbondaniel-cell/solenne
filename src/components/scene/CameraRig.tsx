import { OrbitControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useEffect, useRef, type ComponentRef } from 'react'
import { VIEWS, type ViewName } from '../../config/views'

interface Props {
  view: ViewName
  /** Changes on every button press, so pressing the same view again resets it */
  resetKey: number
}

export function CameraRig({ view, resetKey }: Props) {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null)
  const camera = useThree((s) => s.camera)
  const invalidate = useThree((s) => s.invalidate)
  const aspect = useThree((s) => s.size.width / s.size.height)
  const narrow = aspect < 1.3

  useEffect(() => {
    const { position, target } = VIEWS[view]
    // Pull back on narrow or portrait screens so the whole house stays visible
    const pull = narrow ? Math.min(2.4, 1.3 / Math.max(0.4, aspect)) : 1
    camera.position.set(
      target[0] + (position[0] - target[0]) * pull,
      target[1] + (position[1] - target[1]) * pull,
      target[2] + (position[2] - target[2]) * pull,
    )
    controls.current?.target.set(...target)
    controls.current?.update()
    invalidate()
    // Window resizing alone should not reset the user's camera
  }, [view, resetKey, narrow, camera, invalidate])

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.12}
      minDistance={6}
      maxDistance={140}
      maxPolarAngle={Math.PI / 2.1}
      screenSpacePanning
    />
  )
}
