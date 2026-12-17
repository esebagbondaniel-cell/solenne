import { useEffect, useRef, useState } from 'react'
import { LAST, STOPS } from '../../story/journey'
import { storyBridge } from '../../story/storyBridge'
import type { Journey } from '../../story/path'
import { SceneCanvas, type SceneProps } from '../scene/SceneCanvas'
import { StoryOverlay } from '../story/StoryOverlay'
import { TIMELINE_LENGTH, useScrollJourney } from '../story/useScrollJourney'
import { Controls } from '../ui/Controls'
import type { ViewName } from '../../config/views'

interface Props {
  journey: Journey
  stop: number
  onStop: (index: number) => void
  roofOverride: boolean | null
  roofShown: boolean
  showRoof: boolean
  showLabels: boolean
  evening: boolean
  exploring: boolean
  view: ViewName
  resetKey: number
  onView: (view: ViewName) => void
  onToggleRoof: () => void
  onToggleLabels: () => void
  onToggleEvening: () => void
  onExplore: () => void
  onLeaveExplore: () => void
  onStoryRoof: () => void
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)')

/**
 * The homepage story. One persistent canvas sits in a sticky, viewport-sized
 * stage inside a tall wrapper. The wrapper's height is the scroll distance of the
 * journey; when it ends, the stage scrolls away with the page and the editorial
 * sections continue as normal.
 */
export function CinematicExperience(p: Props) {
  const { journey, stop, exploring } = p
  const track = useRef<HTMLElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const [animated, setAnimated] = useState(() => !reducedMotion().matches)
  const [narrow, setNarrow] = useState(() => window.innerWidth < 768)

  const scene: SceneProps = {
    view: p.view,
    resetKey: p.resetKey,
    showRoof: p.showRoof,
    showLabels: p.showLabels,
    evening: p.evening,
    story: exploring ? undefined : { journey, roofOverride: p.roofOverride },
  }

  const api = useScrollJourney({
    journey,
    track,
    animated,
    onStop: p.onStop,
    // Written straight to the DOM so scrolling does not re-render React
    onProgress: (fraction) => {
      if (bar.current) bar.current.style.transform = `scaleX(${fraction})`
    },
  })

  useEffect(() => {
    storyBridge.jumpTo = (index) => api.current.jumpTo(index)
    const query = reducedMotion()
    const onMotion = () => setAnimated(!query.matches)
    const onResize = () => setNarrow(window.innerWidth < 768)
    query.addEventListener('change', onMotion)
    window.addEventListener('resize', onResize)
    return () => {
      query.removeEventListener('change', onMotion)
      window.removeEventListener('resize', onResize)
    }
  }, [api])

  useEffect(() => {
    if (exploring) return
    const onKey = (e: KeyboardEvent) => {
      const field = (e.target as HTMLElement | null)?.closest('input, textarea, select, [contenteditable]')
      if (field || e.altKey || e.ctrlKey || e.metaKey) return
      const inStory = track.current && track.current.getBoundingClientRect().top <= 1 && track.current.getBoundingClientRect().bottom > innerHeight / 2
      if (!inStory) return
      if (e.key === 'ArrowRight') api.current.goTo(Math.min(LAST, stop + 1))
      if (e.key === 'ArrowLeft') api.current.goTo(Math.max(0, stop - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [api, stop, exploring])

  // Phones travel the same path with about a third less scrolling
  const unit = narrow ? 55 : 85
  const height = animated ? `${TIMELINE_LENGTH * unit + 100}svh` : '100svh'

  return (
    <section id="residence" ref={track} aria-label="The residence, a cinematic tour" className="relative bg-ink" style={{ height }}>
      <div className={exploring ? 'fixed inset-0 z-[60] touch-none bg-ink' : 'sticky top-0 h-svh overflow-hidden bg-ink'}>
        <SceneCanvas {...scene} />
        {exploring ? (
          <Controls
            view={p.view}
            showRoof={p.showRoof}
            showLabels={p.showLabels}
            onView={p.onView}
            onToggleRoof={p.onToggleRoof}
            onToggleLabels={p.onToggleLabels}
            evening={p.evening}
            onToggleEvening={p.onToggleEvening}
            onTour={p.onLeaveExplore}
          />
        ) : (
          <StoryOverlay
            stop={stop}
            animated={animated}
            progressRef={bar}
            roofShown={p.roofShown}
            showLabels={p.showLabels}
            evening={p.evening}
            onGo={(i) => api.current.goTo(Math.max(0, Math.min(STOPS.length - 1, i)))}
            onToggleRoof={p.onStoryRoof}
            onToggleLabels={p.onToggleLabels}
            onToggleEvening={p.onToggleEvening}
            onToggleMotion={() => setAnimated((v) => !v)}
            onExplore={p.onExplore}
          />
        )}
      </div>
    </section>
  )
}
