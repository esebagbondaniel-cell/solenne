import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { LAST } from '../../story/journey'
import { createPath, doorOpen, roofLift, ROOF_RISE, type Journey, type Pose } from '../../story/path'

interface Props {
  journey: Journey
  /** The visitor's own roof setting */
  showRoof: boolean
  /** A temporary choice for the current stop only; null follows the story */
  roofOverride: boolean | null
}

/** Drives the camera, roof and door from the journey position. Replaces OrbitControls. */
export function StoryRig({ journey, showRoof, roofOverride }: Props) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera
  const scene = useThree((s) => s.scene)
  const gl = useThree((s) => s.gl)
  const invalidate = useThree((s) => s.invalidate)
  const { width, height } = useThree((s) => s.size)
  const path = useMemo(() => createPath(width / height), [width, height])
  const pose = useRef<Pose>({ position: new THREE.Vector3(), yaw: 0, pitch: 0, fov: 38 })
  const shadowState = useRef('')
  const userRoof = useRef(showRoof)

  useLayoutEffect(() => {
    userRoof.current = showRoof
    invalidate()
  }, [showRoof, roofOverride, path, invalidate])

  useEffect(() => {
    journey.invalidate = invalidate
    // Interiors need a much closer near plane than the aerial views
    camera.near = 0.1
    invalidate()
    return () => {
      journey.invalidate = () => {}
      // Hand everything back exactly as the manual viewer expects it
      camera.near = 0.5
      camera.fov = 38
      camera.clearViewOffset()
      camera.updateProjectionMatrix()
      for (const layer of scene.getObjectsByProperty('name', 'roof-layer')) {
        layer.position.y = 0
        layer.visible = userRoof.current
      }
      const door = scene.getObjectByName('front-door')
      if (door) door.rotation.y = 0
      gl.shadowMap.needsUpdate = true
      invalidate()
    }
  }, [journey, camera, scene, gl, invalidate])

  useFrame(() => {
    const u = journey.u
    const { position, yaw, pitch, fov } = path(u, pose.current)
    camera.position.copy(position)
    camera.rotation.set(pitch, yaw, 0, 'YXZ')
    camera.fov = fov
    // Shift the subject away from the text: right on wide screens, up on phones
    const hero = u < 0.5 || u > LAST - 0.5 ? 1 : 0.6
    if (width >= 900) camera.setViewOffset(width, height, -width * 0.13 * hero, 0, width, height)
    else camera.setViewOffset(width, height, 0, height * 0.13, width, height)
    camera.updateProjectionMatrix()

    const lift = roofOverride === true ? 0 : roofLift(u)
    const visible = (roofOverride ?? showRoof) && lift < 0.999
    for (const layer of scene.getObjectsByProperty('name', 'roof-layer')) {
      layer.visible = visible
      layer.position.y = lift * ROOF_RISE
    }
    const open = doorOpen(u)
    const door = scene.getObjectByName('front-door')
    if (door) door.rotation.y = open * 1.45

    // Redraw the shadow map only at a few steps, not on every frame
    const state = `${visible}|${Math.round(lift * 4)}|${Math.round(open * 3)}`
    if (state !== shadowState.current) {
      shadowState.current = state
      gl.shadowMap.needsUpdate = true
    }
  })

  return null
}
