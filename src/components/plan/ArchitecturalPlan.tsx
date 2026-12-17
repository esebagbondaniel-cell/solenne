import { Fragment } from 'react'
import { DIM } from '../../config/dimensions'
import { ROOMS, WALLS, roomArea, type Room } from '../../config/plan'
import { FURNITURE, type Piece } from '../furniture/furnitureData'
import { BEDS } from '../site/Courtyard'
import { DOORS, WORLD, finishOf, type Door } from './planDrawing'

const INK = '#171816'
const FILL: Record<string, string> = {
  oak: '#c19463', linen: '#f7f3ec', fabric: '#857a6b', travertine: '#ddd1bc', graphite: '#403f3b',
  bronze: '#8b6c47', plaster: '#efe9de', obsidian: '#22231f', rug: '#e3d8c6',
}
const { courtyard: C, pool: P, terrace: T, parking: K, house: H } = DIM

/** Plain rectangle from centre and size (metres, top view). */
const Box = ({ x, z, w, d, fill, rx = 0.06, stroke = INK, sw = 0.025, opacity = 1 }: { x: number; z: number; w: number; d: number; fill: string; rx?: number; stroke?: string; sw?: number; opacity?: number }) => (
  <rect x={x - w / 2} y={z - d / 2} width={w} height={d} rx={rx} fill={fill} stroke={stroke} strokeWidth={sw} opacity={opacity} />
)

function Furniture({ piece }: { piece: Piece }) {
  const [mat, x, z, w, h, d, lift = 0] = piece
  const fill = FILL[mat] ?? '#ccc'
  // Pieces that are hidden under others, or only add height in 3D
  if (mat === 'rug') return null
  if (mat === 'bronze' && h === 0.68) return null
  if (mat === 'plaster' && lift) return <Box x={x} z={z} w={w} d={d} fill={fill} rx={0.1} stroke="#bdb09a" opacity={0.9} />
  // Beds: duvet, pillows at the headboard (west)
  if (mat === 'linen' && w > 2 && h < 0.3)
    return (
      <g>
        <Box x={x} z={z} w={w} d={d} fill={fill} rx={0.08} />
        <line x1={x + 0.15} y1={z - d / 2} x2={x + 0.15} y2={z + d / 2} stroke="#b9ab94" strokeWidth={0.03} />
        {[-1, 1].map((s) => (
          <Box key={s} x={x - w / 2 + 0.32} z={z + (s * d) / 4} w={0.42} d={d / 2 - 0.16} fill="#ffffff" rx={0.1} stroke="#b9ab94" />
        ))}
      </g>
    )
  // Bath
  if (mat === 'linen' && w > 1.5 && h > 0.5)
    return (
      <g>
        <Box x={x} z={z} w={w} d={d} fill="#ffffff" rx={0.2} />
        <Box x={x + 0.05} z={z} w={w - 0.3} d={d - 0.25} fill="#e7eef0" rx={0.3} stroke="#9fb0b3" />
        <circle cx={x - w / 2 + 0.12} cy={z} r={0.05} fill={INK} />
      </g>
    )
  // Washer and dryer
  if (mat === 'linen' && w < 0.8 && h > 0.8)
    return (
      <g>
        <Box x={x} z={z} w={w} d={d} fill="#ffffff" rx={0.06} />
        <circle cx={x} cy={z} r={0.22} fill="#e7eef0" stroke="#9fb0b3" strokeWidth={0.03} />
      </g>
    )
  // Cushions
  if (mat === 'linen' && w < 0.5) return <Box x={x} z={z} w={w} d={d} fill={fill} rx={0.1} stroke="#b9ab94" />
  // Outdoor loungers
  if (mat === 'linen') return (
    <g>
      <Box x={x} z={z} w={w} d={d} fill="#f2ece1" rx={0.1} />
      <line x1={x - w / 2} y1={z - d / 2 + 0.6} x2={x + w / 2} y2={z - d / 2 + 0.6} stroke="#b9ab94" strokeWidth={0.03} />
    </g>
  )
  // Tall storage: wardrobes, shelving, cupboards, drawn with the architect's cross
  if (h >= 1.6 && mat !== 'obsidian')
    return (
      <g>
        <Box x={x} z={z} w={w} d={d} fill={mat === 'graphite' ? fill : '#d8b690'} rx={0.02} />
        <line x1={x - w / 2} y1={z - d / 2} x2={x + w / 2} y2={z + d / 2} stroke={INK} strokeWidth={0.02} opacity={0.5} />
        <line x1={x - w / 2} y1={z + d / 2} x2={x + w / 2} y2={z - d / 2} stroke={INK} strokeWidth={0.02} opacity={0.5} />
      </g>
    )
  // Screen on the wall
  if (mat === 'obsidian') return <Box x={x} z={z} w={w} d={d} fill={fill} rx={0.02} />
  // Sofa backs
  if (mat === 'fabric' && (w <= 0.3 || d <= 0.3)) return <Box x={x} z={z} w={w} d={d} fill="#6d6357" rx={0.08} />
  // Dining and lounge chairs
  if (mat === 'fabric' && w <= 0.6 && d <= 0.6) return <Box x={x} z={z} w={w} d={d} fill={fill} rx={0.16} />
  // Sofas: seat cushions along the long side
  if (mat === 'fabric' && h >= 0.7) {
    const long = d > w
    const n = Math.max(2, Math.round((long ? d : w) / 1.2))
    return (
      <g>
        <Box x={x} z={z} w={w} d={d} fill={fill} rx={0.12} />
        {Array.from({ length: n - 1 }, (_, i) => {
          const t = ((i + 1) / n - 0.5) * (long ? d : w)
          return long ? <line key={i} x1={x - w / 2 + 0.05} y1={z + t} x2={x + w / 2 - 0.05} y2={z + t} stroke="#5d5448" strokeWidth={0.025} /> : <line key={i} x1={x + t} y1={z - d / 2 + 0.05} x2={x + t} y2={z + d / 2 - 0.05} stroke="#5d5448" strokeWidth={0.025} />
        })}
      </g>
    )
  }
  // Headboards and other fabric panels
  if (mat === 'fabric') return <Box x={x} z={z} w={w} d={d} fill="#6d6357" rx={0.04} />
  // Vanities with a basin
  if (mat === 'travertine' && h > 0.8 && w < 0.7)
    return (
      <g>
        <Box x={x} z={z} w={w} d={d} fill={fill} rx={0.03} />
        <ellipse cx={x} cy={z} rx={Math.min(0.2, w / 2 - 0.08)} ry={0.22} fill="#ffffff" stroke="#9fb0b3" strokeWidth={0.025} />
      </g>
    )
  // Kitchen island
  if (mat === 'travertine' && h > 0.8)
    return (
      <g>
        <Box x={x} z={z} w={w} d={d} fill={fill} rx={0.04} />
        <Box x={x + 0.1} z={z - d / 2 + 0.55} w={0.4} d={0.6} fill="#ffffff" stroke="#9fb0b3" rx={0.05} />
        <line x1={x - w / 2 + 0.12} y1={z - d / 2 + 0.05} x2={x - w / 2 + 0.12} y2={z + d / 2 - 0.05} stroke="#b9ab94" strokeWidth={0.025} />
      </g>
    )
  // Kitchen run along the east wall
  if (mat === 'graphite' && h > 0.8 && d > 3)
    return (
      <g>
        <Box x={x} z={z} w={w} d={d} fill={fill} rx={0.02} />
        <Box x={x} z={z - 1.4} w={0.4} d={0.55} fill="#d9dfe0" rx={0.05} stroke="#9fb0b3" />
        {[-0.2, 0.2].flatMap((dx) => [0.2, 0.7].map((dz) => <circle key={`${dx}${dz}`} cx={x + dx * 0.9} cy={z + 0.4 + dz * 0.4} r={0.09} fill="none" stroke="#e8dcc8" strokeWidth={0.025} />))}
      </g>
    )
  // Tables
  if (mat === 'oak' && h < 0.2) return <Box x={x} z={z} w={w} d={d} fill={fill} rx={0.08} />
  return <Box x={x} z={z} w={w} d={d} fill={fill} rx={0.05} />
}

/** Fixtures that the 3D model does not contain; drawn as indicative symbols only. */
function Indicative() {
  const wc = (x: number, z: number, rot = 0) => (
    <g transform={`translate(${x} ${z}) rotate(${rot})`}>
      <rect x={-0.19} y={-0.34} width={0.38} height={0.18} rx={0.04} fill="#fff" stroke={INK} strokeWidth={0.025} />
      <ellipse cx={0} cy={0.02} rx={0.18} ry={0.24} fill="#fff" stroke={INK} strokeWidth={0.025} />
    </g>
  )
  const shower = (x: number, z: number, s = 0.9) => (
    <g>
      <rect x={x - s / 2} y={z - s / 2} width={s} height={s} fill="#e7eef0" stroke="#9fb0b3" strokeWidth={0.03} />
      <line x1={x - s / 2} y1={z - s / 2} x2={x + s / 2} y2={z + s / 2} stroke="#9fb0b3" strokeWidth={0.02} />
      <circle cx={x} cy={z} r={0.05} fill="#9fb0b3" />
    </g>
  )
  return (
    <g>
      {wc(-11.6, 1.5, 0)}
      {shower(-11.55, 2.65)}
      {wc(-8.6, 1.5, 0)}
      {shower(-8.55, 2.65)}
      {wc(-9.9, -3.65, 180)}
      {shower(-10.9, -4.2)}
      {wc(-4.3, 10.55, 180)}
    </g>
  )
}

function DoorMark({ d }: { d: Door }) {
  const wall = 0.3
  if (d.kind === 'sliding') {
    const along = d.axis === 'x'
    const len = d.to - d.from
    const p = (a: number, b: number, off: number) => (along ? { x: d.from + a, y: d.at + off - 0.04, width: b - a, height: 0.08 } : { x: d.at + off - 0.04, y: d.from + a, width: 0.08, height: b - a })
    return (
      <g>
        <rect {...p(0, len * 0.58, -0.07)} fill="#dbe9ec" stroke={INK} strokeWidth={0.025} />
        <rect {...p(len * 0.42, len, 0.07)} fill="#dbe9ec" stroke={INK} strokeWidth={0.025} />
      </g>
    )
  }
  if (d.kind === 'opening') {
    const [a1, a2] = d.axis === 'x' ? [[d.from, d.at - wall / 4, d.to, d.at - wall / 4], [d.from, d.at + wall / 4, d.to, d.at + wall / 4]] : [[d.at - wall / 4, d.from, d.at - wall / 4, d.to], [d.at + wall / 4, d.from, d.at + wall / 4, d.to]]
    return (
      <g stroke="#a69c8c" strokeWidth={0.03} strokeDasharray="0.12 0.1">
        <line x1={a1[0]} y1={a1[1]} x2={a1[2]} y2={a1[3]} />
        <line x1={a2[0]} y1={a2[1]} x2={a2[2]} y2={a2[3]} />
      </g>
    )
  }
  if (!d.hinge || !d.closed || !d.open || !d.radius) return null
  const v1 = [d.closed[0] - d.hinge[0], d.closed[1] - d.hinge[1]]
  const v2 = [d.open[0] - d.hinge[0], d.open[1] - d.hinge[1]]
  const sweep = v1[0] * v2[1] - v1[1] * v2[0] > 0 ? 1 : 0
  return (
    <g>
      <path d={`M ${d.closed[0]} ${d.closed[1]} A ${d.radius} ${d.radius} 0 0 ${sweep} ${d.open[0]} ${d.open[1]}`} fill="none" stroke="#71695e" strokeWidth={0.03} />
      <line x1={d.hinge[0]} y1={d.hinge[1]} x2={d.open[0]} y2={d.open[1]} stroke={d.kind === 'front' ? '#a8794a' : INK} strokeWidth={d.kind === 'front' ? 0.12 : 0.06} strokeLinecap="round" />
    </g>
  )
}

function Dimension({ x1, z1, x2, z2, label, flip = 1 }: { x1: number; z1: number; x2: number; z2: number; label: string; flip?: number }) {
  const vertical = x1 === x2
  const mx = (x1 + x2) / 2
  const mz = (z1 + z2) / 2
  const tick = 0.28
  return (
    <g stroke="#6b645a" strokeWidth={0.04}>
      <line x1={x1} y1={z1} x2={x2} y2={z2} />
      {vertical ? (
        <>
          <line x1={x1 - tick} y1={z1} x2={x1 + tick} y2={z1} />
          <line x1={x2 - tick} y1={z2} x2={x2 + tick} y2={z2} />
        </>
      ) : (
        <>
          <line x1={x1} y1={z1 - tick} x2={x1} y2={z1 + tick} />
          <line x1={x2} y1={z2 - tick} x2={x2} y2={z2 + tick} />
        </>
      )}
      <text x={vertical ? mx - 0.35 * flip : mx} y={vertical ? mz : mz - 0.3 * flip} fill="#493328" stroke="none" fontSize={0.52} fontWeight={600} textAnchor="middle" transform={vertical ? `rotate(-90 ${mx - 0.35 * flip} ${mz})` : undefined} style={{ fontVariantNumeric: 'tabular-nums' }}>
        {label}
      </text>
    </g>
  )
}

/** Hand-placed labels where furniture would otherwise sit underneath the text. */
const LABEL: Record<string, { dx?: number; dz?: number; badge?: [number, number]; two?: boolean }> = {
  'Master Bedroom': { dx: 1.6, dz: 0, two: true },
  'Bedroom 2': { dx: 1.6, two: true },
  'Bedroom 3': { dx: 1.6, two: true },
  'Bedroom 4': { dx: 1.6, two: true },
  'Grand Living': { dz: 2.4 },
  Dining: { dz: 2.7 },
  Kitchen: { dz: -2.3 },
  Laundry: { dx: -1.0 },
  'Master Bath & Dressing': { badge: [-10.4, -5.7] },
  'Bath 3': { badge: [-12.4, 1.55] },
  'Bath 2': { badge: [-9.5, 1.55] },
  'Powder Room': { badge: [-4.6, 8.4] },
  'Cloak & Store': { badge: [4.4, 8.5] },
}

function Label({ room, n, selected }: { room: Room; n: number; selected: boolean }) {
  const w = room.x[1] - room.x[0]
  const h = room.z[1] - room.z[0]
  const cx = (room.x[0] + room.x[1]) / 2 + (LABEL[room.name]?.dx ?? 0)
  const cz = (room.z[0] + room.z[1]) / 2 + (LABEL[room.name]?.dz ?? 0)
  const o = LABEL[room.name] ?? {}
  if (o.badge)
    return (
      <g style={{ pointerEvents: 'none' }}>
        <circle cx={o.badge[0]} cy={o.badge[1]} r={0.34} fill={selected ? '#c77a45' : '#fff'} stroke="#30312d" strokeWidth={0.04} />
        <text x={o.badge[0]} y={o.badge[1] + 0.14} fontSize={0.4} fontWeight={700} textAnchor="middle" fill={selected ? '#fff' : '#30312d'}>{n}</text>
      </g>
    )
  const upright = w < 2.6 && h > w * 2
  const words = room.name.replace(' & ', ' & ').split(' ')
  const lines = (o.two || room.name.length * 0.36 > w - 0.5) && !upright ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [room.name]
  const size = w < 3.4 ? 0.36 : 0.44
  const area = `${roomArea(room).toFixed(1)} m²`
  return (
    <g transform={upright ? `rotate(-90 ${cx} ${cz})` : undefined} style={{ pointerEvents: 'none' }} fill={selected ? '#30221c' : '#30312d'} textAnchor="middle">
      {lines.map((l, i) => (
        <text key={l} x={cx} y={cz - 0.1 + (i - (lines.length - 1) / 2) * size * 1.25} fontSize={size} fontWeight={700} letterSpacing={0.05} style={{ textTransform: 'uppercase' }}>
          {l}
        </text>
      ))}
      <text x={cx} y={cz + 0.15 + (lines.length - 1) * size * 0.65 + size * 0.7} fontSize={size * 0.82} fill="#6b645a" fontWeight={500}>
        {n} · {area}
      </text>
    </g>
  )
}

interface Props {
  selected: string
  onSelect: (name: string) => void
}

const STAGGER = [0, 1, 2]

export function ArchitecturalPlan({ selected, onSelect }: Props) {
  const rugs = FURNITURE.filter((p) => p[0] === 'rug')
  const items = FURNITURE.filter((p) => p[0] !== 'rug').sort((a, b) => (a[4] as number) - (b[4] as number))
  const sel = ROOMS.find((r) => r.name === selected)

  return (
    <svg viewBox={`${WORLD.x} ${WORLD.z} ${WORLD.w} ${WORLD.h}`} className="block h-auto w-full" role="img" aria-label="Architectural floor plan of The Urban Sanctuary, north at the top. Room list below.">
      <defs>
        <filter id="plan-shadow" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0.14" dy="0.2" stdDeviation="0.13" floodColor="#171816" floodOpacity="0.3" />
        </filter>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0.05" dy="0.09" stdDeviation="0.07" floodColor="#171816" floodOpacity="0.22" />
        </filter>
        <linearGradient id="water" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fb9bd" />
          <stop offset="1" stopColor="#4d7f86" />
        </linearGradient>
        <pattern id="p-travertine" width="0.9" height="0.9" patternUnits="userSpaceOnUse">
          <rect width="0.9" height="0.9" fill="#e6dccb" />
          <path d="M0 0H0.9M0 0V0.9" stroke="#cdbfa8" strokeWidth="0.025" />
        </pattern>
        <pattern id="p-tile" width="0.3" height="0.3" patternUnits="userSpaceOnUse">
          <rect width="0.3" height="0.3" fill="#e4ebec" />
          <path d="M0 0H0.3M0 0V0.3" stroke="#c4d0d2" strokeWidth="0.015" />
        </pattern>
        <pattern id="p-concrete" width="1.2" height="1.2" patternUnits="userSpaceOnUse">
          <rect width="1.2" height="1.2" fill="#d4d1ca" />
          <path d="M0 0H1.2" stroke="#bdb9b0" strokeWidth="0.02" />
        </pattern>
        <pattern id="p-oak" width="1.2" height="0.2" patternUnits="userSpaceOnUse">
          <rect width="1.2" height="0.2" fill="#e6cfae" />
          <path d="M0 0H1.2M0.5 0V0.2" stroke="#cdb28c" strokeWidth="0.018" />
        </pattern>
        <pattern id="p-lawn" width="0.5" height="0.5" patternUnits="userSpaceOnUse">
          <rect width="0.5" height="0.5" fill="#e9ede2" />
          <circle cx="0.12" cy="0.2" r="0.025" fill="#d3dac6" />
          <circle cx="0.38" cy="0.4" r="0.025" fill="#d3dac6" />
        </pattern>
      </defs>

      {/* Site */}
      <rect x={WORLD.x} y={WORLD.z} width={WORLD.w} height={WORLD.h} fill="url(#p-lawn)" />
      <rect x={T.minX} y={T.minZ} width={T.maxX - T.minX} height={T.maxZ - T.minZ} fill="url(#p-travertine)" stroke="#bdb09a" strokeWidth={0.04} />
      <rect x={-1.4} y={H.maxZ} width={2.8} height={20 - H.maxZ} fill="url(#p-travertine)" />
      <rect x={K.minX} y={K.minZ} width={K.maxX - K.minX} height={K.maxZ - K.minZ} fill="#cfcbc3" stroke="#a69c8c" strokeWidth={0.04} />
      {/* Covered parking: canopy line and bays */}
      <rect x={K.minX} y={K.minZ} width={K.maxX - K.minX} height={K.maxZ - K.minZ} fill="none" stroke="#6b645a" strokeWidth={0.05} strokeDasharray="0.35 0.2" />
      <line x1={(K.minX + K.maxX) / 2} y1={K.minZ + 0.6} x2={(K.minX + K.maxX) / 2} y2={K.maxZ - 0.3} stroke="#fff" strokeWidth={0.06} strokeDasharray="0.5 0.3" />
      {[8.8, 12.2].map((cx) => (
        <g key={cx} filter="url(#soft)">
          <rect x={cx - 0.92} y={12.2} width={1.84} height={4.4} rx={0.5} fill="#403f3b" stroke={INK} strokeWidth={0.03} />
          <rect x={cx - 0.78} y={13.2} width={1.56} height={2.1} rx={0.3} fill="#22231f" stroke="#6b645a" strokeWidth={0.02} />
          <rect x={cx - 0.7} y={12.45} width={0.28} height={0.14} rx={0.05} fill="#e8dcc8" />
          <rect x={cx + 0.42} y={12.45} width={0.28} height={0.14} rx={0.05} fill="#e8dcc8" />
        </g>
      ))}

      {/* Courtyard */}
      <rect x={C.minX} y={C.minZ} width={C.maxX - C.minX} height={C.maxZ - C.minZ} fill="#d8cdb9" />
      {Array.from({ length: 10 }, (_, i) => (
        <line key={i} x1={C.minX} y1={C.minZ + (i + 1)} x2={C.maxX} y2={C.minZ + (i + 1)} stroke="#c6b9a2" strokeWidth={0.02} />
      ))}
      {/* Oak deck beside the living room */}
      <rect x={-3.6} y={-4.45} width={6.5} height={2} fill="url(#p-oak)" stroke="#b9996f" strokeWidth={0.03} />
      <Box x={-1} z={-3.45} w={3} d={0.6} fill="#c19463" rx={0.06} />
      <Box x={1.55} z={-3.35} w={0.7} d={0.7} fill="#8b6c47" rx={0.35} />
      {/* Pool: coping, water and steps of light */}
      <g filter="url(#soft)">
        <rect x={P.minX} y={P.minZ} width={P.maxX - P.minX} height={P.maxZ - P.minZ} rx={0.06} fill="#e7dfd0" stroke="#a69c8c" strokeWidth={0.04} />
      </g>
      <rect x={P.minX + P.rim} y={P.minZ + P.rim} width={P.maxX - P.minX - 2 * P.rim} height={P.maxZ - P.minZ - 2 * P.rim} fill="url(#water)" stroke="#3f6a70" strokeWidth={0.04} />
      {[-0.5, 0.2, 0.9].map((o) => (
        <path key={o} d={`M ${-2.6 + o * 2} ${-0.8 + o} q 0.6 -0.25 1.2 0 t 1.2 0`} fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={0.04} />
      ))}
      {/* Stepping stones, beds and trees */}
      <rect x={-3.6} y={2.55} width={7} height={1.3} fill="#dbe2cf" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={-3.5 + i * 0.99} y={2.7} width={0.85} height={1} rx={0.05} fill="#ddd1bc" stroke="#b9ab94" strokeWidth={0.02} />
      ))}
      {BEDS.map((b, i) => (
        <g key={i}>
          <rect x={b.x[0]} y={b.z[0]} width={b.x[1] - b.x[0]} height={b.z[1] - b.z[0]} fill="#b7c29c" stroke="#8b6c47" strokeWidth={0.07} />
          {Array.from({ length: 14 }, (_, k) => (
            <circle key={k} cx={b.x[0] + 0.25 + ((k * 0.37) % Math.max(0.5, b.x[1] - b.x[0] - 0.5))} cy={b.z[0] + 0.4 + ((k * 0.93) % (b.z[1] - b.z[0] - 0.8))} r={0.1 + (k % 3) * 0.04} fill="#8d9660" opacity={0.85} />
          ))}
        </g>
      ))}
      <rect x={-4.18} y={-2} width={0.48} height={4} fill="#c19463" stroke={INK} strokeWidth={0.025} />
      {[[4.45, -1.5, 1.25], [-4.75, 3.2, 0.8]].map(([x, z, r]) => (
        <g key={x}>
          <circle cx={x + 0.15} cy={z + 0.2} r={r} fill="#171816" opacity={0.12} />
          <circle cx={x} cy={z} r={r} fill="#8aa06a" stroke="#5f7448" strokeWidth={0.04} opacity={0.92} />
          <circle cx={x} cy={z} r={0.1} fill="#5a4630" />
        </g>
      ))}
      {[[-9.5, 16.5, 1.4]].map(([x, z, r]) => (
        <g key={x}>
          <circle cx={x + 0.2} cy={z + 0.25} r={r} fill="#171816" opacity={0.1} />
          <circle cx={x} cy={z} r={r} fill="#9db27d" stroke="#6b8352" strokeWidth={0.04} opacity={0.9} />
        </g>
      ))}

      {/* Floors */}
      {ROOMS.map((r) => {
        const f = finishOf(r)
        return <rect key={r.name} x={r.x[0]} y={r.z[0]} width={r.x[1] - r.x[0]} height={r.z[1] - r.z[0]} fill={`url(#p-${f})`} />
      })}
      {rugs.map((p, i) => (
        <g key={i}>
          <Box x={p[1]} z={p[2]} w={p[3]} d={p[5]} fill={FILL.rug} rx={0.08} stroke="#c3b59d" sw={0.03} />
          <Box x={p[1]} z={p[2]} w={p[3] - 0.3} d={p[5] - 0.3} fill="none" rx={0.05} stroke="#c3b59d" sw={0.02} />
        </g>
      ))}
      {sel && <rect x={sel.x[0]} y={sel.z[0]} width={sel.x[1] - sel.x[0]} height={sel.z[1] - sel.z[0]} fill="#c77a45" opacity={0.28} />}

      <g filter="url(#soft)">
        {items.map((p, i) => (
          <Furniture key={i} piece={p} />
        ))}
        <Indicative />
      </g>

      {/* Walls with depth */}
      <g filter="url(#plan-shadow)">
        {WALLS.map((w, i) => {
          const glass = w.kind === 'glass'
          const exterior = !glass && w.thickness >= 0.3
          const t = glass ? (w.at === C.minZ || w.at === C.maxZ || w.at === C.minX || w.at === C.maxX ? 0.16 : 0.28) : w.thickness
          const x = w.axis === 'x' ? w.from : w.at - t / 2
          const y = w.axis === 'x' ? w.at - t / 2 : w.from
          const width = w.axis === 'x' ? w.to - w.from : t
          const height = w.axis === 'x' ? t : w.to - w.from
          if (glass)
            return (
              <g key={i}>
                <rect x={x} y={y} width={width} height={height} fill="#e8f1f3" stroke={INK} strokeWidth={0.03} />
                {w.axis === 'x' ? <line x1={x} y1={w.at} x2={x + width} y2={w.at} stroke="#6f8f92" strokeWidth={0.03} /> : <line x1={w.at} y1={y} x2={w.at} y2={y + height} stroke="#6f8f92" strokeWidth={0.03} />}
              </g>
            )
          return <rect key={i} x={x} y={y} width={width} height={height} fill={exterior ? INK : '#5a564d'} />
        })}
        {/* Corner posts close the exterior outline */}
        {[[H.minX + 0.15, H.minZ + 0.15], [H.maxX - 0.15, H.minZ + 0.15], [H.minX + 0.15, H.maxZ - 0.15], [H.maxX - 0.15, H.maxZ - 0.15]].map(([x, z], i) => (
          <rect key={i} x={x - 0.15} y={z - 0.15} width={0.3} height={0.3} fill={INK} />
        ))}
      </g>

      {DOORS.map((d, i) => (
        <DoorMark key={i} d={d} />
      ))}

      {/* Labels */}
      {ROOMS.map((r, i) => (
        <Label key={r.name} room={r} n={i + 1} selected={r.name === selected} />
      ))}
      <g fontSize={0.5} fill="#30312d" fontWeight={700} textAnchor="middle" letterSpacing={0.08} style={{ pointerEvents: 'none' }}>
        <text x={0} y={4.62} fontSize={0.46}>COURTYARD · 12.0 × 10.0 m</text>
        <text x={0} y={-0.15} fontSize={0.42} fill="#fff">POOL</text>
        <text x={0} y={0.55} fontSize={0.38} fill="#fff" >6.5 × 4.0 m</text>
        <text x={(T.minX + T.maxX) / 2} y={-13.8}>TERRACE</text>
        <text x={(K.minX + K.maxX) / 2} y={K.maxZ + 0.9}>COVERED PARKING · 2 CARS</text>
        <text x={0} y={19.1} fontSize={0.4} fill="#6b645a">STREET</text>
      </g>

      {/* Dimensions, north arrow, scale */}
      <Dimension x1={H.minX} z1={-17.6} x2={H.maxX} z2={-17.6} label={`${(H.maxX - H.minX).toFixed(1)} m`} />
      <Dimension x1={-16.4} z1={H.minZ} x2={-16.4} z2={H.maxZ} label={`${(H.maxZ - H.minZ).toFixed(1)} m`} />
      <g transform="translate(13.6 -17.4)">
        <circle r={1.05} fill="#fff" stroke={INK} strokeWidth={0.05} />
        <path d="M0 -0.85 L0.35 0.35 L0 0.1 L-0.35 0.35 Z" fill={INK} />
        <text y={-1.35} textAnchor="middle" fontSize={0.6} fontWeight={700}>N</text>
      </g>
      <g transform="translate(-14 18.4)">
        <rect width={5} height={0.18} fill="#fff" stroke={INK} strokeWidth={0.03} />
        {STAGGER.map((i) => (
          <Fragment key={i}>{i % 2 === 0 && <rect x={i * 1.25 * 1.0} width={1.25 * (i === 2 ? 2 : 1)} height={0.18} fill={INK} />}</Fragment>
        ))}
        <text x={0} y={0.8} fontSize={0.42} fontWeight={700}>0</text>
        <text x={5} y={0.8} fontSize={0.42} fontWeight={700} textAnchor="end">5 m</text>
      </g>

      {/* Click targets */}
      {ROOMS.map((r) => (
        <rect
          key={r.name}
          x={r.x[0]}
          y={r.z[0]}
          width={r.x[1] - r.x[0]}
          height={r.z[1] - r.z[0]}
          fill="transparent"
          className="cursor-pointer"
          onClick={() => onSelect(r.name)}
        />
      ))}
    </svg>
  )
}
