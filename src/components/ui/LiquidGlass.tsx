import { createElement, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/**
 * Liquid glass: the backdrop is refracted at the rim like a thick convex lens
 * (SVG displacement map applied through backdrop-filter), with a touch of colour
 * dispersion, a small blur and a bright specular edge.
 *
 * Real refraction needs desktop Chromium (Chrome, Edge, Opera, Brave). Elsewhere,
 * and on phones, it falls back to a plain frosted blur so nothing breaks.
 */
const refracts =
  typeof navigator !== 'undefined' && /Chrome\/|Chromium\/|Edg\//.test(navigator.userAgent) && !/Mobile|Android/i.test(navigator.userAgent)

const cache = new Map<string, string>()

/** Displacement map: neutral grey in the middle, pushing the rim's samples inward. */
function makeMap(w: number, h: number, radius: number, bezel: number): string {
  const key = `${w}x${h}:${radius}:${bezel}`
  const hit = cache.get(key)
  if (hit) return hit
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  const img = ctx.createImageData(w, h)
  const hx = w / 2
  const hy = h / 2
  const r = Math.min(radius, hx, hy)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hx
      const py = y + 0.5 - hy
      const qx = Math.abs(px) - (hx - r)
      const qy = Math.abs(py) - (hy - r)
      const ox = Math.max(qx, 0)
      const oy = Math.max(qy, 0)
      const len = Math.hypot(ox, oy)
      const depth = -(len + Math.min(Math.max(qx, qy), 0) - r)
      let vx = 0.5
      let vy = 0.5
      if (depth > 0 && depth < bezel) {
        let nx: number
        let ny: number
        if (len > 0) {
          nx = (Math.sign(px) * ox) / len
          ny = (Math.sign(py) * oy) / len
        } else if (qx > qy) {
          nx = Math.sign(px)
          ny = 0
        } else {
          nx = 0
          ny = Math.sign(py)
        }
        // Convex lens profile: strongest at the edge, easing to nothing inside the bezel
        const m = Math.pow(1 - depth / bezel, 2.2)
        vx = 0.5 - (nx * m) / 2
        vy = 0.5 - (ny * m) / 2
      }
      const i = (y * w + x) * 4
      img.data[i] = Math.round(vx * 255)
      img.data[i + 1] = Math.round(vy * 255)
      img.data[i + 2] = 128
      img.data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  const url = canvas.toDataURL('image/png')
  if (cache.size > 40) cache.clear()
  cache.set(key, url)
  return url
}

interface Props {
  as?: 'div' | 'header' | 'li' | 'section'
  radius?: number
  /** Width of the refracting rim, in px */
  bezel?: number
  /** How far the rim bends the backdrop, in px */
  depth?: number
  /** Colour fringing at the rim, 0 to 0.2 */
  dispersion?: number
  blur?: number
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

export function LiquidGlass({ as = 'div', radius = 28, bezel = 24, depth = 34, dispersion = 0.06, blur = 1.2, className = '', style, children }: Props) {
  const ref = useRef<HTMLElement>(null)
  const id = 'lg' + useId().replace(/[^a-zA-Z0-9]/g, '')
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !refracts) return
    let frame = 0
    const measure = () => {
      frame = 0
      const w = Math.round(el.offsetWidth)
      const h = Math.round(el.offsetHeight)
      setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }))
    }
    const ro = new ResizeObserver(() => {
      if (!frame) frame = requestAnimationFrame(measure)
    })
    ro.observe(el)
    measure()
    return () => {
      ro.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])

  const map = useMemo(() => (size && size.w > 8 && size.h > 8 ? makeMap(size.w, size.h, radius, Math.min(bezel, size.h / 2 - 1)) : ''), [size, radius, bezel])
  const live = refracts && !!map

  const backdrop = live ? `url(#${id}) saturate(1.3)` : 'blur(16px) saturate(1.5)'
  const s2 = depth * 2
  const channel = (scale: number, name: string, m: string) => (
    <>
      <feDisplacementMap in="SourceGraphic" in2="map" scale={scale} xChannelSelector="R" yChannelSelector="G" result={`d${name}`} />
      <feColorMatrix in={`d${name}`} type="matrix" values={m} result={name} />
    </>
  )

  return createElement(
    as,
    {
      ref,
      className: `liquid-glass ${className}`,
      style: { borderRadius: radius, backdropFilter: backdrop, WebkitBackdropFilter: backdrop, ...style },
    },
    live && size && (
      <svg aria-hidden="true" width={0} height={0} style={{ position: 'absolute', pointerEvents: 'none' }}>
        <defs>
          <filter id={id} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x={0} y={0} width={size.w} height={size.h} colorInterpolationFilters="sRGB">
            <feImage href={map} x={0} y={0} width={size.w} height={size.h} preserveAspectRatio="none" result="map" />
            {channel(s2 * (1 + dispersion), 'r', '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0')}
            {channel(s2, 'g', '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0')}
            {channel(s2 * (1 - dispersion), 'b', '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0')}
            <feBlend in="r" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="b" mode="screen" result="rgb" />
            <feGaussianBlur in="rgb" stdDeviation={blur} />
          </filter>
        </defs>
      </svg>
    ),
    children,
  )
}
