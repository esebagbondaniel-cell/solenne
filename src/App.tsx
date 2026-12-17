
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { SiteFooter } from './components/layout/SiteFooter'
import { SiteHeader } from './components/layout/SiteHeader'
import { EnquirySection } from './components/sections/EnquirySection'
import { FloorPlanSection } from './components/sections/FloorPlanSection'
import { MaterialsSection } from './components/sections/MaterialsSection'
import { PhilosophySection } from './components/sections/PhilosophySection'
import { SpacesSection } from './components/sections/SpacesSection'
import { SpecificationsSection } from './components/sections/SpecificationsSection'
import { UrbanSettingSection } from './components/sections/UrbanSettingSection'
import { SceneErrorBoundary } from './components/ui/SceneErrorBoundary'
import type { ViewName } from './config/views'
import { useReveal } from './hooks/useReveal'
import { roofLift, type Journey } from './story/path'
import { storyBridge } from './story/storyBridge'
import { scroller } from './utils/scroller'
import { hasWebGL } from './utils/webgl'

// Load the cinematic 3D experience as a separate JavaScript chunk.
const CinematicExperience = lazy(() =>
  import('./components/sections/CinematicExperience').then((module) => ({
    default: module.CinematicExperience,
  })),
)

const webgl = hasWebGL()

/** Shown when WebGL is unavailable or the 3D scene fails. */
function StaticHero() {
  return (
    <section
      id="residence"
      aria-label="SOLENNE"
      className="flex min-h-svh items-end bg-ink px-5 pt-28 pb-16 text-ivory md:px-16"
    >
      <div className="max-w-2xl">
        <h1 className="font-serif text-[clamp(3rem,10vw,7rem)] tracking-[0.3em]">
          SOLENNE
        </h1>
        <p className="mt-2 text-[11px] tracking-[0.3em] text-ivory/75 uppercase">
          Architecture &amp; Living
        </p>
        <p className="mt-6 font-serif text-3xl leading-tight">
          The Urban Sanctuary
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ivory/75">
          The 3D tour is unavailable on this browser or device. The floor plan
          and the rest of the site below work without it.
        </p>
      </div>
    </section>
  )
}

/** Lightweight fallback displayed while the 3D experience loads. */
function LoadingHero() {
  return (
    <section
      id="residence"
      aria-label="Loading SOLENNE residence"
      aria-busy="true"
      className="flex min-h-svh items-end bg-ink px-5 pt-28 pb-16 text-ivory md:px-16"
    >
      <div className="max-w-2xl">
        <h1 className="font-serif text-[clamp(3rem,10vw,7rem)] tracking-[0.3em]">
          SOLENNE
        </h1>
        <p className="mt-2 text-[11px] tracking-[0.3em] text-ivory/75 uppercase">
          Architecture &amp; Living
        </p>
        <p className="mt-6 font-serif text-3xl leading-tight">
          The Urban Sanctuary
        </p>
        <p className="mt-3 text-sm text-ivory/65">
          Preparing the residence…
        </p>
      </div>
    </section>
  )
}

export default function App() {
  const [exploring, setExploring] = useState(false)
  const [view, setView] = useState<ViewName>('exterior')
  const [resetKey, setResetKey] = useState(0)
  const [showRoof, setShowRoof] = useState(true)
  const [showLabels, setShowLabels] = useState(false)
  const [evening, setEvening] = useState(true)
  const [journey] = useState<Journey>(() => ({ u: 0, invalidate: () => {} }))
  const [stop, setStop] = useState(0)

  /** Roof choice made during the tour; lasts for one stop and never changes showRoof. */
  const [roofOverride, setRoofOverride] = useState<boolean | null>(null)
  const [sceneFailed, setSceneFailed] = useState(false)

  useReveal()

  // Smooth wheel scrolling for mouse and trackpad users, synced with ScrollTrigger.
  useEffect(() => {
    scroller.start()
    return () => scroller.stopEngine()
  }, [])

  const onStop = useCallback((index: number) => {
    setStop(index)
    setRoofOverride(null)
  }, [])

  // Free exploring locks the page behind it; the scroll position is kept, never reset.
  useEffect(() => {
    if (!exploring) return

    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    scroller.lock(true)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExploring(false)
    }

    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previous
      scroller.lock(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [exploring])

  const selectView = (next: ViewName) => {
    setView(next)
    setResetKey((k) => k + 1)

    // Top-down opens as a readable floor plan; the buttons can change it.
    setShowRoof(next !== 'top')
    setShowLabels(next === 'top')
  }

  const explore = () => {
    setView('exterior')
    setResetKey((k) => k + 1)
    setRoofOverride(null)
    setExploring(true)
  }

  /** Floor-plan and space sections send the camera to a stop of the story. */
  const goToStop = useCallback((index: number) => {
    setExploring(false)
    requestAnimationFrame(() => storyBridge.jumpTo(index))
  }, [])

  const has3d = webgl && !sceneFailed
  const roofShown = roofOverride ?? (showRoof && roofLift(stop) < 0.5)

  return (
    <>
      <a
        href="#philosophy"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:rounded focus:bg-ivory focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <SiteHeader show3d={has3d} />

      <main>
        {has3d ? (
          <SceneErrorBoundary
            fallback={<StaticHero />}
            onError={() => setSceneFailed(true)}
          >
            <Suspense fallback={<LoadingHero />}>
              <CinematicExperience
                journey={journey}
                stop={stop}
                onStop={onStop}
                roofOverride={roofOverride}
                roofShown={roofShown}
                showRoof={showRoof}
                showLabels={showLabels}
                evening={evening}
                exploring={exploring}
                view={view}
                resetKey={resetKey}
                onView={selectView}
                onToggleRoof={() => setShowRoof((v) => !v)}
                onToggleLabels={() => setShowLabels((v) => !v)}
                onToggleEvening={() => setEvening((v) => !v)}
                onExplore={explore}
                onLeaveExplore={() => setExploring(false)}
                onStoryRoof={() => setRoofOverride(!roofShown)}
              />
            </Suspense>
          </SceneErrorBoundary>
        ) : (
          <StaticHero />
        )}

        <div
          aria-hidden="true"
          className="h-24 bg-gradient-to-b from-ink to-white md:h-40"
        />

        <PhilosophySection />
        <FloorPlanSection show3d={has3d} onExploreStop={goToStop} />
        <SpacesSection show3d={has3d} onExploreStop={goToStop} />
        <MaterialsSection />
        <UrbanSettingSection />
        <SpecificationsSection />
        <EnquirySection />
      </main>

      <SiteFooter />
    </>
  )
}
