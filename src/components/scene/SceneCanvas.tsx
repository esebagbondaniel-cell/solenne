import { Canvas, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect } from 'react'
import { ATMOSPHERE } from '../../config/materials'
import type { ViewName } from '../../config/views'
import { applyAtmosphere } from '../../materials/library'
import { CameraRig } from './CameraRig'
import { Lighting } from './Lighting'
import { Model } from './Model'
import { RoomLabels } from './RoomLabels'
import { StoryRig } from '../story/StoryRig'
import type { Journey } from '../../story/path'

/** The model never moves, so shadows are redrawn only when the roof or sun changes. */
function StaticShadows({ showRoof, evening }: { showRoof: boolean; evening: boolean }) {
  const gl = useThree((s) => s.gl)
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    gl.shadowMap.autoUpdate = false
    gl.shadowMap.needsUpdate = true
    invalidate()
  }, [gl, invalidate, showRoof, evening])
  return null
}

/** Updates the shared lamp materials when switching between day and evening. */
function Atmosphere({ evening }: { evening: boolean }) {
  const invalidate = useThree((s) => s.invalidate)
  useLayoutEffect(() => {
    applyAtmosphere(evening)
    invalidate()
  }, [evening, invalidate])
  return null
}

export interface SceneProps {
  view: ViewName
  resetKey: number
  showRoof: boolean
  showLabels: boolean
  evening: boolean
  /** Present while the cinematic tour is running; otherwise the manual camera is used */
  story?: { journey: Journey; roofOverride: boolean | null }
}

export function SceneCanvas({ view, resetKey, showRoof, showLabels, evening, story }: SceneProps) {
  const { sky } = evening ? ATMOSPHERE.evening : ATMOSPHERE.day
  return (
    // frameloop="demand": the GPU only draws when something changes
    <Canvas shadows="percentage" dpr={[1, 1.5]} frameloop="demand" camera={{ fov: 38, near: 0.5, far: 400 }}>
      <color attach="background" args={[sky]} />
      {/* Haze starts beyond the house, even from the pulled-back phone view */}
      <fog attach="fog" args={[sky, 115, 250]} />
      <Lighting evening={evening} />
      <Atmosphere evening={evening} />
      <Model showRoof={showRoof} />
      {showLabels && <RoomLabels />}
      <StaticShadows showRoof={showRoof} evening={evening} />
      {story ? (
        <StoryRig journey={story.journey} showRoof={showRoof} roofOverride={story.roofOverride} />
      ) : (
        <CameraRig view={view} resetKey={resetKey} />
      )}
    </Canvas>
  )
}
