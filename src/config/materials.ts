/** Colour and surface settings. Change a value here to restyle the whole model. */
export interface SurfaceSettings {
  color: string
  roughness: number
  metalness?: number
  /** Procedural texture (see materials/textures.ts) */
  texture?: TextureName
  /** Depth of the surface relief taken from the same texture */
  bump?: number
  /** Strength of sky reflection (only set on glossy surfaces) */
  reflect?: number
}

export type TextureName = 'travertine' | 'concrete' | 'oak' | 'stone' | 'grain' | 'leaf' | 'facade'

export const SURFACES = {
  travertine: { color: '#efe6d3', roughness: 0.8, texture: 'travertine', bump: 1.2 },
  concrete: { color: '#aca394', roughness: 0.93, texture: 'concrete', bump: 1.5 },
  plaster: { color: '#e9e4d9', roughness: 0.95 },
  floor: { color: '#ddd2bd', roughness: 0.45, texture: 'stone', reflect: 0.15 },
  paving: { color: '#d3c7b0', roughness: 0.85, texture: 'stone', bump: 1.5 },
  plinth: { color: '#a69c8c', roughness: 0.9, texture: 'concrete', bump: 1 },
  roof: { color: '#c2bbac', roughness: 1, texture: 'grain', bump: 0.8 },
  fascia: { color: '#e9e4d9', roughness: 0.7 },
  oak: { color: '#b4824f', roughness: 0.55, texture: 'oak', bump: 0.6 },
  bronze: { color: '#80603f', roughness: 0.34, metalness: 0.75, reflect: 1.1 },
  graphite: { color: '#45443e', roughness: 0.7 },
  obsidian: { color: '#22231f', roughness: 0.45 },
  linen: { color: '#f1ede4', roughness: 1 },
  fabric: { color: '#9a907f', roughness: 1, texture: 'grain' },
  rug: { color: '#bfae92', roughness: 1, texture: 'grain', bump: 2 },
  lawn: { color: '#84915f', roughness: 1, texture: 'grain' },
  soil: { color: '#857459', roughness: 1, texture: 'grain', bump: 3 },
  bark: { color: '#77634e', roughness: 1, texture: 'concrete', bump: 3 },
  asphalt: { color: '#66645e', roughness: 1, texture: 'grain' },
  city: { color: '#cfd0ce', roughness: 0.9, texture: 'facade' },
  cityWarm: { color: '#d6cec0', roughness: 0.9, texture: 'facade' },
  cityDark: { color: '#b4babd', roughness: 0.7, texture: 'facade' },
  cityGround: { color: '#c4c1b8', roughness: 1, texture: 'grain' },
  water: { color: '#14393b', roughness: 0.22, metalness: 0.2, reflect: 1.4 },
} satisfies Record<string, SurfaceSettings>

export type SurfaceName = keyof typeof SURFACES

export const GLASS = { color: '#a9c2c4', opacity: 0.22 }

/** Two looks for the same model. Day is the default. */
export const ATMOSPHERE = {
  day: { sky: '#dce3e4', sunColor: '#ffeccb', sun: 2.3, sunPosition: [24, 30, 16], ambient: 1.4, glow: 0.14, fixtures: '#f3e2bd', windows: 0 },
  evening: { sky: '#2a2c36', sunColor: '#ffb184', sun: 0.75, sunPosition: [30, 18, 22], ambient: 0.9, glow: 0.7, fixtures: '#ffc978', windows: 0.55 },
} as const
