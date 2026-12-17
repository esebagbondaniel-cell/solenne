import * as THREE from 'three'
import { ATMOSPHERE, GLASS, SURFACES, type SurfaceName, type SurfaceSettings } from '../config/materials'
import { getTexture, makeGlow, makeRippleNormals, makeSkyReflection, makeWindowLights } from './textures'

let skyReflection: THREE.Texture | undefined
let windowLights: THREE.Texture | undefined
const sky = () => (skyReflection ??= makeSkyReflection())

const cache = new Map<SurfaceName, THREE.MeshStandardMaterial>()

/** One shared material per surface, created on first use. */
export function getMaterial(name: SurfaceName) {
  let material = cache.get(name)
  if (!material) {
    const { texture, bump, reflect, color, roughness, metalness = 0 }: SurfaceSettings = SURFACES[name]
    material = new THREE.MeshStandardMaterial({ color, roughness, metalness })
    if (texture) {
      material.map = getTexture(texture)
      if (bump) {
        material.bumpMap = material.map
        material.bumpScale = bump
      }
    }
    if (reflect) {
      material.envMap = sky()
      material.envMapIntensity = reflect
    }
    if (name === 'water') {
      material.normalMap = makeRippleNormals()
      material.normalScale.set(0.25, 0.25)
    }
    if (name.startsWith('city') && name !== 'cityGround') {
      material.emissive.set('#ffffff')
      material.emissiveMap = windowLights ??= makeWindowLights()
      material.emissiveIntensity = 0
    }
    cache.set(name, material)
  }
  return material
}

let glass: THREE.MeshStandardMaterial | undefined
export function getGlass() {
  return (glass ??= new THREE.MeshStandardMaterial({
    color: GLASS.color,
    opacity: GLASS.opacity,
    transparent: true,
    depthWrite: false,
    roughness: 0.03,
    metalness: 0.5,
    envMap: sky(),
    envMapIntensity: 1.3,
  }))
}

/** Lamp faces: unlit, so they read as glowing and cost almost nothing. */
export const fixtureMaterial = new THREE.MeshBasicMaterial({ color: ATMOSPHERE.day.fixtures, toneMapped: false })

const glows = new Map<'spot' | 'wash', THREE.MeshBasicMaterial>()

/** Additive light patches on floors and walls. */
export function getGlow(kind: 'spot' | 'wash') {
  let material = glows.get(kind)
  if (!material) {
    material = new THREE.MeshBasicMaterial({
      color: '#ffb866',
      map: makeGlow(kind),
      opacity: ATMOSPHERE.day.glow,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      forceSinglePass: true,
      toneMapped: false,
    })
    glows.set(kind, material)
  }
  return material
}

export function applyAtmosphere(evening: boolean) {
  const look = evening ? ATMOSPHERE.evening : ATMOSPHERE.day
  fixtureMaterial.color.set(look.fixtures)
  for (const material of glows.values()) material.opacity = look.glow
  for (const name of ['city', 'cityWarm', 'cityDark'] as const) getMaterial(name).emissiveIntensity = look.windows
}
