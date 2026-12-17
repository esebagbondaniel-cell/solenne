import { ATMOSPHERE } from '../../config/materials'

/** One shadow-casting sun plus soft sky light. Evening adds two warm lamps. */
export function Lighting({ evening }: { evening: boolean }) {
  const look = evening ? ATMOSPHERE.evening : ATMOSPHERE.day
  return (
    <>
      <hemisphereLight args={[evening ? '#9aa4c8' : '#e8eef4', '#96876f', look.ambient]} />
      <directionalLight
        position={[...look.sunPosition]}
        intensity={look.sun}
        color={look.sunColor}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-camera-far={90}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      {evening && (
        <>
          {/* No shadows from these, to keep them cheap */}
          <pointLight position={[-0.5, 2.2, -3.9]} color="#ffb569" intensity={14} distance={13} decay={1.6} />
          <pointLight position={[0, 3, 13]} color="#ffb569" intensity={10} distance={10} decay={1.6} />
        </>
      )}
    </>
  )
}
