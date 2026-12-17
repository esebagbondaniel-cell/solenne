import { CHAPTERS, LAST, STOPS } from '../../story/journey'
import { LiquidGlass } from '../ui/LiquidGlass'

interface Props {
  stop: number
  animated: boolean
  progressRef: React.RefObject<HTMLDivElement | null>
  roofShown: boolean
  showLabels: boolean
  evening: boolean
  onGo: (index: number) => void
  onToggleRoof: () => void
  onToggleLabels: () => void
  onToggleEvening: () => void
  onToggleMotion: () => void
  onExplore: () => void
}

const chip = (active: boolean) =>
  `min-h-9 cursor-pointer rounded-full border px-3 text-xs transition-colors ${
    active ? 'border-ivory bg-ivory text-ink' : 'border-ivory/40 bg-ink/55 text-ivory hover:bg-ink/80'
  }`

/** All the on-screen text and controls of the story. Positioned inside the sticky scene. */
export function StoryOverlay(p: Props) {
  const { stop, onGo } = p
  const { chapter, eyebrow, title, text } = STOPS[stop]
  const first = stop === 0
  const Heading = first ? 'h1' : 'h2'

  return (
    <>
      <div data-ui className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/15 to-transparent transition-opacity duration-700" style={{ opacity: first ? 1 : 0 }} />
      <div data-ui className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/60 to-transparent" />

      <div data-ui className="absolute inset-x-0 bottom-0 z-10 h-0.5 bg-ivory/15">
        <div ref={p.progressRef} className="h-full origin-left bg-bronze-light" style={{ transform: 'scaleX(0)' }} />
      </div>

      {/* Scene options: top row on phones, bottom right on larger screens */}
      <div data-ui className="absolute top-[4.4rem] right-3 left-3 z-10 flex flex-wrap gap-1.5 md:top-auto md:right-6 md:bottom-6 md:left-auto md:justify-end">
        <button type="button" aria-pressed={p.roofShown} className={chip(p.roofShown)} onClick={p.onToggleRoof}>
          Roof
        </button>
        <button type="button" aria-pressed={p.showLabels} className={chip(p.showLabels)} onClick={p.onToggleLabels}>
          Room names
        </button>
        <button type="button" aria-pressed={p.evening} className={chip(p.evening)} onClick={p.onToggleEvening}>
          Evening
        </button>
        <button type="button" aria-pressed={p.animated} className={chip(p.animated)} onClick={p.onToggleMotion}>
          Motion
        </button>
        <button type="button" className={chip(false)} onClick={p.onExplore}>
          Explore freely
        </button>
      </div>

      <nav data-ui aria-label="Chapters" className="absolute top-1/2 right-5 z-10 hidden -translate-y-1/2 flex-col items-end gap-1 lg:flex">
        {CHAPTERS.map((name, i) => {
          const active = chapter === i + 1
          return (
            <button
              key={name}
              type="button"
              aria-current={active ? 'step' : undefined}
              onClick={() => onGo(STOPS.findIndex((s) => s.chapter === i + 1))}
              className={`flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs ${active ? 'bg-ivory text-ink' : 'bg-ink/55 text-ivory hover:bg-ink/80'}`}
            >
              {name}
              <span className={`h-px ${active ? 'w-6 bg-bronze' : 'w-3 bg-ivory/50'}`} />
            </button>
          )
        })}
      </nav>

      <section data-ui aria-live="polite" aria-label="Chapter" className="absolute right-3 bottom-[4.6rem] left-3 z-10 md:right-auto md:bottom-24 md:left-10 md:w-[26rem] lg:left-16">
        {first ? (
          <div key={stop} className="story-card text-ivory">
            <p className="text-[clamp(2.2rem,8vw,4.5rem)] leading-none font-semibold tracking-[0.34em]">SOLENNE</p>
            <p className="mt-2 text-[11px] tracking-[0.3em] text-ivory/75 uppercase">Architecture &amp; Living</p>
            <Heading className="display mt-6 text-[clamp(2.2rem,4.8vw,3.6rem)]">
              {title.replace(/\.$/, '').split(' ').slice(0, -1).join(' ')} <em>{title.replace(/\.$/, '').split(' ').slice(-1)}</em>.
            </Heading>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/80">{text}</p>
            <p className="mt-5 flex items-center gap-2 text-xs text-ivory/80">
              <span className="scroll-cue inline-block h-5 w-px bg-bronze-light" />
              {p.animated ? 'Scroll to approach' : 'Press Next to move through the residence'}
            </p>
          </div>
        ) : (
          <LiquidGlass key={stop} radius={28} className="story-card liquid-glass-light bg-white/50 p-5 md:p-7">
            <p className="eyebrow text-coffee">
              0{chapter} · {eyebrow}
            </p>
            <Heading className={`mt-2 font-serif leading-tight text-obsidian ${stop === LAST ? 'text-2xl md:text-3xl' : 'text-xl md:text-3xl'}`}>{title}</Heading>
            <p className="mt-2 text-sm leading-relaxed text-graphite">{text}</p>
            {stop === LAST && (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button type="button" className="btn btn-dark" onClick={p.onExplore}>
                  Explore the property
                </button>
                <a href="#contact" className="btn btn-light">
                  Make an enquiry
                </a>
                <p className="w-full pt-1 text-xs text-graphite">Keep scrolling to read about the architecture.</p>
              </div>
            )}
          </LiquidGlass>
        )}
      </section>

      <div data-ui className="absolute right-3 bottom-3 left-3 z-10 flex items-center justify-between gap-3 md:right-auto md:bottom-6 md:left-10 md:w-[26rem] lg:left-16">
        <button type="button" className="btn btn-glass min-h-11 px-5"   disabled={stop === 0} onClick={() => onGo(stop - 1)}>
          Previous
        </button>
        <p className="rounded-full bg-ink/55 px-3 py-1 text-xs text-ivory tabular-nums">
          {chapter} / {CHAPTERS.length} · {CHAPTERS[chapter - 1]}
        </p>
        <button type="button" className="btn btn-orange min-h-11 px-7"   disabled={stop === LAST} onClick={() => onGo(stop + 1)}>
          Next
        </button>
      </div>
    </>
  )
}
