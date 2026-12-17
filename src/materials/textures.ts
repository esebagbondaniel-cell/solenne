import * as THREE from 'three'
import type { TextureName } from '../config/materials'

/**
 * Small textures painted in code, so there are no image files to download.
 * They are near-white so that the colour in config/materials.ts shows through.
 * One tile covers 2 x 2 m.
 */
const SIZE = 512

function seeded(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647
}

type Painter = (ctx: CanvasRenderingContext2D, random: () => number) => void

const shade = (v: number, a = 1) => `rgba(${v},${v - 4},${v - 10},${a})`

/** Soft cloudy variation, wrapped so tiles join without seams. */
function mottle(ctx: CanvasRenderingContext2D, random: () => number, count: number, strength: number) {
  for (let i = 0; i < count; i++) {
    const x = random() * SIZE
    const y = random() * SIZE
    const r = 20 + random() * 80
    const v = random() > 0.5 ? 255 : 90
    for (const dx of [-SIZE, 0, SIZE]) {
      for (const dy of [-SIZE, 0, SIZE]) {
        const g = ctx.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r)
        g.addColorStop(0, shade(v, strength))
        g.addColorStop(1, shade(v, 0))
        ctx.fillStyle = g
        ctx.fillRect(x + dx - r, y + dy - r, r * 2, r * 2)
      }
    }
  }
}

function speckle(ctx: CanvasRenderingContext2D, random: () => number, count: number, max: number, alpha: number) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = shade(random() > 0.7 ? 255 : 80, random() * alpha)
    const r = 1 + random() * max
    ctx.fillRect(random() * SIZE, random() * SIZE, r, r)
  }
}

const PAINTERS: Record<TextureName, Painter> = {
  // Four courses of 0.5 m with staggered joints, sediment bands and pores
  travertine(ctx, random) {
    for (let course = 0; course < 4; course++) {
      const top = course * 128
      ctx.fillStyle = shade(232 + Math.floor(random() * 18))
      ctx.fillRect(0, top, SIZE, 128)
      for (let i = 0; i < 70; i++) {
        ctx.fillStyle = shade(random() > 0.35 ? 150 : 255, 0.08 + random() * 0.16)
        ctx.fillRect(random() * SIZE - 60, top + random() * 126, 40 + random() * 220, 1 + random() * 4)
      }
      for (let i = 0; i < 110; i++) {
        ctx.fillStyle = shade(125, 0.2 + random() * 0.35)
        ctx.fillRect(random() * SIZE, top + random() * 124, 2 + random() * 9, 1 + random() * 2)
      }
      ctx.fillStyle = shade(140, 0.75)
      ctx.fillRect(0, top, SIZE, 3)
      ctx.fillRect((course % 2 ? 128 : 384) - 1, top, 3, 128)
    }
  },
  // Board-marked concrete with formwork tie holes
  concrete(ctx, random) {
    mottle(ctx, random, 90, 0.1)
    speckle(ctx, random, 3500, 2.5, 0.3)
    for (let y = 0; y < SIZE; y += 64) {
      ctx.fillStyle = shade(100, 0.16 + random() * 0.12)
      ctx.fillRect(0, y, SIZE, 2)
    }
    ctx.fillStyle = shade(80, 0.55)
    for (const x of [96, 416]) {
      for (const y of [96, 352]) {
        ctx.beginPath()
        ctx.arc(x, y, 7, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  },
  // Vertical boards with grain
  oak(ctx, random) {
    for (let x = 0; x < SIZE; x += 64) {
      ctx.fillStyle = shade(205 + Math.floor(random() * 45))
      ctx.fillRect(x, 0, 64, SIZE)
      for (let i = 0; i < 45; i++) {
        ctx.fillStyle = shade(95, 0.08 + random() * 0.22)
        ctx.fillRect(x + random() * 62, random() * SIZE, 1 + random() * 2, 60 + random() * 300)
      }
      ctx.fillStyle = shade(70, 0.6)
      ctx.fillRect(x, 0, 2, SIZE)
    }
  },
  // Large-format stone, 1 x 1 m, with fine joints
  stone(ctx, random) {
    for (const x of [0, 256]) {
      for (const y of [0, 256]) {
        ctx.fillStyle = shade(230 + Math.floor(random() * 22))
        ctx.fillRect(x, y, 256, 256)
      }
    }
    mottle(ctx, random, 60, 0.09)
    speckle(ctx, random, 2200, 2, 0.22)
    ctx.fillStyle = shade(140, 0.55)
    for (const p of [0, 256]) {
      ctx.fillRect(p, 0, 3, SIZE)
      ctx.fillRect(0, p, SIZE, 3)
    }
  },
  grain(ctx, random) {
    speckle(ctx, random, 9000, 4, 0.3)
  },
  leaf(ctx, random) {
    mottle(ctx, random, 120, 0.16)
    speckle(ctx, random, 7000, 3, 0.35)
  },
  // City facades: a 2 x 2 m tile is stretched to one storey by the skyline UVs
  facade(ctx, random) {
    for (let y = 0; y < SIZE; y += 128) {
      for (let x = 0; x < SIZE; x += 64) {
        ctx.fillStyle = shade(188 + Math.floor(random() * 34))
        ctx.fillRect(x + 6, y + 30, 54, 82)
      }
    }
  },
}

/** Lit windows for the evening skyline: black except for a scatter of warm panes. */
export function makeWindowLights() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SIZE
  const ctx = canvas.getContext('2d')!
  const random = seeded(31)
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, SIZE, SIZE)
  for (let y = 0; y < SIZE; y += 128) {
    for (let x = 0; x < SIZE; x += 64) {
      if (random() > 0.85) {
        ctx.fillStyle = random() > 0.5 ? '#ffd59a' : '#f3b76a'
        ctx.fillRect(x + 6, y + 30, 54, 82)
      }
    }
  }
  return toTexture(canvas)
}

function toTexture(canvas: HTMLCanvasElement) {
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

const cache = new Map<TextureName, THREE.CanvasTexture>()

export function getTexture(name: TextureName) {
  let texture = cache.get(name)
  if (!texture) {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = SIZE
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = shade(248)
    ctx.fillRect(0, 0, SIZE, SIZE)
    PAINTERS[name](ctx, seeded(name.length * 97 + 7))
    texture = toTexture(canvas)
    cache.set(name, texture)
  }
  return texture
}

/** A painted sky used for soft reflections on glass, bronze and water. */
export function makeSkyReflection() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const g = ctx.createLinearGradient(0, 0, 0, 256)
  g.addColorStop(0, '#7f9cb8')
  g.addColorStop(0.48, '#f4eee2')
  g.addColorStop(0.52, '#8c8373')
  g.addColorStop(1, '#4a463d')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 512, 256)
  // Distant buildings along the horizon
  const random = seeded(5)
  ctx.fillStyle = 'rgba(95,100,108,0.55)'
  for (let x = 0; x < 512; x += 14) ctx.fillRect(x, 128 - 4 - random() * 22, 9, 26)
  const texture = new THREE.CanvasTexture(canvas)
  texture.mapping = THREE.EquirectangularReflectionMapping
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

/** Gentle static ripples for the reflecting pool. */
export function makeRippleNormals() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const image = ctx.createImageData(size, size)
  const k = (Math.PI * 2) / size
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4
      image.data[i] = 128 + 14 * Math.sin(k * (3 * x + 2 * y)) + 8 * Math.sin(k * (7 * x - 4 * y))
      image.data[i + 1] = 128 + 14 * Math.cos(k * (2 * x - 3 * y)) + 8 * Math.cos(k * (5 * x + 6 * y))
      image.data[i + 2] = 255
      image.data[i + 3] = 255
    }
  }
  ctx.putImageData(image, 0, 0)
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}

/** Soft round spot and linear fade, used to fake pools of light without real lamps. */
export function makeGlow(kind: 'spot' | 'wash') {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const ctx = canvas.getContext('2d')!
  const g =
    kind === 'spot'
      ? ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
      : ctx.createRadialGradient(64, 128, 0, 64, 128, 128)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.45, 'rgba(255,255,255,0.4)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  if (kind === 'wash') {
    // Narrow the wash into an upward beam
    ctx.translate(64, 128)
    ctx.scale(0.5, 1)
    ctx.translate(-64, -128)
  }
  ctx.fillRect(-64, 0, 256, 128)
  return new THREE.CanvasTexture(canvas)
}
