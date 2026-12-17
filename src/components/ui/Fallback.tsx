import { DIM } from '../../config/dimensions'
import { ROOMS, ZONE_COLORS, roomArea } from '../../config/plan'

/** Shown when WebGL is unavailable: a flat plan drawn from the same data. */
export function Fallback() {
  const { courtyard, pool, terrace, parking } = DIM
  const outline = [
    { name: 'Terrace', x: [terrace.minX, terrace.maxX], z: [terrace.minZ, terrace.maxZ] },
    { name: 'Parking', x: [parking.minX, parking.maxX], z: [parking.minZ, parking.maxZ] },
    { name: 'Courtyard', x: [courtyard.minX, courtyard.maxX], z: [courtyard.minZ, courtyard.maxZ] },
  ]
  return (
    <div className="h-full overflow-auto p-6">
      <h1 className="text-lg tracking-[0.35em]">SOLENNE</h1>
      <p className="mb-4 max-w-xl text-sm text-graphite">
        3D view is unavailable on this browser or device, so here is the floor plan of The Urban Sanctuary. North is up.
      </p>
      <svg viewBox="-16 -17 32 36" className="mx-auto w-full max-w-2xl" role="img" aria-label="Floor plan of The Urban Sanctuary">
        {outline.map((o) => (
          <g key={o.name}>
            <rect x={o.x[0]} y={o.z[0]} width={o.x[1] - o.x[0]} height={o.z[1] - o.z[0]} fill="#e2dccd" stroke="#45443e" strokeWidth={0.08} />
          </g>
        ))}
        <rect x={pool.minX} y={pool.minZ} width={pool.maxX - pool.minX} height={pool.maxZ - pool.minZ} fill="#2f5a5c" />
        {ROOMS.map((r, i) => (
          <g key={r.name}>
            <rect x={r.x[0]} y={r.z[0]} width={r.x[1] - r.x[0]} height={r.z[1] - r.z[0]} fill={ZONE_COLORS[r.zone]} stroke="#45443e" strokeWidth={0.1} />
            <text x={(r.x[0] + r.x[1]) / 2} y={(r.z[0] + r.z[1]) / 2 + 0.25} fontSize={0.75} textAnchor="middle" fill="#22231f">
              {i + 1}
            </text>
          </g>
        ))}
        <text x={-0.2} y={3.6} fontSize={0.7} textAnchor="middle">Courtyard</text>
        <text x={1} y={-13.8} fontSize={0.7} textAnchor="middle">Terrace</text>
        <text x={10.5} y={14.5} fontSize={0.7} textAnchor="middle">Parking</text>
      </svg>
      <ol className="mx-auto mt-4 grid max-w-2xl list-decimal grid-cols-2 gap-x-8 pl-5 text-sm">
        {ROOMS.map((r) => (
          <li key={r.name}>
            {r.name} · {Math.round(roomArea(r))} m²
          </li>
        ))}
      </ol>
    </div>
  )
}
