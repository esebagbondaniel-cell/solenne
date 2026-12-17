import { GROSS_AREA } from '../../config/plan'
import { VIEWS, type ViewName } from '../../config/views'

interface Props {
  view: ViewName
  showRoof: boolean
  showLabels: boolean
  evening: boolean
  onToggleEvening: () => void
  onTour: () => void
  onView: (view: ViewName) => void
  onToggleRoof: () => void
  onToggleLabels: () => void
}

const button = (active: boolean) =>
  `rounded-full border px-4 py-1.5 text-sm cursor-pointer transition-colors ${
    active ? 'border-obsidian bg-obsidian text-ivory' : 'border-stone-warm bg-ivory/90 text-obsidian hover:bg-sand'
  }`

export function Controls({ view, showRoof, showLabels, onView, onToggleRoof, onToggleLabels, evening, onToggleEvening, onTour }: Props) {
  return (
    <>
      <header className="pointer-events-none absolute top-4 left-4 z-10 rounded-lg bg-ivory/85 px-3 py-2">
        <p className="text-lg tracking-[0.35em]">SOLENNE</p>
        <p className="text-xs text-graphite">The Urban Sanctuary · design development · about {Math.round(GROSS_AREA)} m² gross</p>
      </header>
      <nav className="absolute right-0 bottom-4 left-0 z-10 flex flex-wrap justify-center gap-2 px-3">
        {(Object.keys(VIEWS) as ViewName[]).map((name) => (
          <button key={name} type="button" aria-pressed={view === name} className={button(view === name)} onClick={() => onView(name)}>
            {VIEWS[name].label}
          </button>
        ))}
        <span className="mx-1 w-px bg-stone-warm" />
        <button type="button" aria-pressed={showRoof} className={button(showRoof)} onClick={onToggleRoof}>
          Roof
        </button>
        <button type="button" aria-pressed={showLabels} className={button(showLabels)} onClick={onToggleLabels}>
          Room names
        </button>
        <button type="button" aria-pressed={evening} className={button(evening)} onClick={onToggleEvening}>
          Evening
        </button>
        <button type="button" className={button(false)} onClick={onTour}>
          Back to the page
        </button>
      </nav>
    </>
  )
}
