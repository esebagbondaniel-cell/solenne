import { useState } from 'react'
import { ROOMS, ZONE_COLORS, roomArea } from '../../config/plan'
import { ROOM_INFO, ZONE_LABEL, stopIndex } from '../../content/site'
import { ArchitecturalPlan } from '../plan/ArchitecturalPlan'
import { Section } from './Section'

interface Props {
  show3d: boolean
  onExploreStop: (index: number) => void
}

/** The plan is drawn from the model's own room, wall and furniture data. North is up. */
export function FloorPlanSection({ show3d, onExploreStop }: Props) {
  const [selected, setSelected] = useState('Grand Living')
  const room = ROOMS.find((r) => r.name === selected) ?? ROOMS[0]
  const info = ROOM_INFO[room.name]
  const n = ROOMS.indexOf(room) + 1

  return (
    <Section id="architecture" number="07" eyebrow="Architecture" wide title={<>A home built around a <em>courtyard.</em></>} intro="Choose a room on the drawing or from the list. Areas are measured to the wall lines of the 3D model, so they include wall thickness.">
      <div className="grid gap-12 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] xl:gap-16">
        <div data-reveal>
          <div className="rounded-[2rem] bg-gradient-to-b from-white to-paper p-3 shadow-[0_2px_0_#fff_inset,0_40px_80px_-40px_rgba(48,34,28,0.55),0_0_0_1px_rgba(166,156,140,0.35)] md:p-8">
            <ArchitecturalPlan selected={selected} onSelect={setSelected} />
          </div>
          <p className="mt-5 max-w-2xl text-xs leading-relaxed text-graphite/80">
            Walls, glazing, courtyard, pool, parking and furniture come from the 3D model. The 3D model has no door leaves except the front door, and no toilets or showers, so door swings and the bathroom fixtures are indicative only.
          </p>
        </div>

        <div className="xl:sticky xl:top-24 xl:self-start">
          <div data-reveal aria-live="polite">
            <p className="eyebrow text-coffee">
              <span className="mr-2 text-orange">{String(n).padStart(2, '0')}</span>
              {ZONE_LABEL[room.zone]}
            </p>
            <h3 className="display mt-3 text-4xl md:text-5xl">{room.name}</h3>
            <p className="mt-5 flex items-baseline gap-3 tabular-nums">
              <span className="font-serif text-6xl leading-none font-light text-orange">{roomArea(room).toFixed(1)}</span>
              <span className="text-sm text-graphite">m² · {(room.x[1] - room.x[0]).toFixed(1)} × {(room.z[1] - room.z[0]).toFixed(1)} m to wall lines</span>
            </p>
            {info && <p className="mt-6 max-w-md text-sm leading-[1.8] text-graphite">{info.text}</p>}
            {show3d && info && (
              <button type="button" onClick={() => onExploreStop(stopIndex(info.stop))} className="btn btn-dark mt-8">
                {info.nearest ? 'Nearest 3D view' : 'Explore in 3D'} <span aria-hidden>→</span>
              </button>
            )}
          </div>
          <ul data-reveal className="mt-12 grid grid-cols-1 gap-x-6 sm:grid-cols-2" aria-label="Rooms">
            {ROOMS.map((r, i) => (
              <li key={r.name}>
                <button
                  type="button"
                  aria-pressed={r.name === selected}
                  onClick={() => setSelected(r.name)}
                  className={`group flex min-h-10 w-full cursor-pointer items-center gap-3 rounded-lg px-2 text-left text-sm transition-colors ${r.name === selected ? 'text-ink' : 'text-graphite hover:text-ink'}`}
                >
                  <span className={`w-6 font-serif text-base tabular-nums transition-colors ${r.name === selected ? 'text-orange' : 'text-stone-warm group-hover:text-orange'}`}>{i + 1}</span>
                  <span className={r.name === selected ? 'font-bold' : ''}>{r.name}</span>
                  <span aria-hidden className="ml-auto h-2 w-2 rounded-full" style={{ background: ZONE_COLORS[r.zone] }} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
