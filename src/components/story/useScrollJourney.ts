import gsap from 'gsap'
import { scroller } from '../../utils/scroller'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef, type RefObject } from 'react'
import { LAST, STOPS } from '../../story/journey'
import type { Journey } from '../../story/path'

gsap.registerPlugin(ScrollTrigger)
// Mobile address bars resize the window while scrolling; ignore that
ScrollTrigger.config({ ignoreMobileResize: true })
// Guided flights should last their stated time even when a slow computer drops frames
gsap.ticker.lagSmoothing(0)

/** Scroll-time units the camera rests at each stop */
const HOLD = 0.5
export const TIMELINE_LENGTH = STOPS.reduce((sum, s) => sum + s.length + HOLD, 0)

interface Options {
  journey: Journey
  track: RefObject<HTMLElement | null>
  /** false = still views: no scrolling and no camera animation */
  animated: boolean
  onProgress: (fraction: number) => void
  onStop: (index: number) => void
}

export function useScrollJourney({ journey, track, animated, onProgress, onStop }: Options) {
  const api = useRef<{ goTo: (index: number) => void; jumpTo: (index: number) => void }>({ goTo: () => {}, jumpTo: () => {} })
  const callbacks = useRef({ onProgress, onStop })
  useLayoutEffect(() => {
    callbacks.current = { onProgress, onStop }
  })

  useLayoutEffect(() => {
    let current = Math.round(journey.u)

    const show = (u: number) => {
      journey.u = u
      journey.invalidate()
      callbacks.current.onProgress(u / LAST)
      const index = Math.round(u)
      if (index !== current) {
        current = index
        callbacks.current.onStop(index)
      }
    }

    if (!animated) {
      show(current)
      api.current.goTo = (index) => show(index)
      api.current.jumpTo = (index) => show(index)
      return
    }

    const proxy = { u: 0 }
    const times: number[] = []
    let timeline!: gsap.core.Timeline

    const context = gsap.context(() => {
      timeline = gsap.timeline({
        defaults: { ease: 'sine.inOut' },
        onUpdate: () => show(proxy.u),
        scrollTrigger: { trigger: track.current, start: 'top top', end: 'bottom bottom', scrub: 0.8 },
      })
      let time = 0
      STOPS.forEach((stop, i) => {
        if (i > 0) {
          timeline.to(proxy, { u: i, duration: stop.length }, time)
          time += stop.length
        }
        if (i === 0 || STOPS[i - 1].chapter !== stop.chapter) timeline.addLabel(`chapter${stop.chapter}`, time)
        timeline.to({}, { duration: HOLD }, time)
        times.push(i === 0 ? 0 : i === LAST ? time + HOLD : time + HOLD / 2)
        time += HOLD
      })
    })

    const trigger = timeline.scrollTrigger!
    const scrollFor = (index: number) => trigger.start + (times[index] / TIMELINE_LENGTH) * (trigger.end - trigger.start)

    /** Move there at once, without the scrub easing */
    const jump = (index: number) => {
      scroller.jump(scrollFor(index))
      ScrollTrigger.update()
      trigger.getTween()?.progress(1)
      timeline.progress(times[index] / TIMELINE_LENGTH)
      show(index)
    }
    /** Match the camera to wherever the page is already scrolled (refresh, back button) */
    const snap = () => {
      const progress = trigger.progress
      trigger.getTween()?.progress(1)
      timeline.progress(progress)
      show(proxy.u)
    }
    snap()
    ScrollTrigger.addEventListener('refresh', snap)

    api.current.jumpTo = jump
    api.current.goTo = (index) => {
      scroller.cancel()
      // Neighbouring stops are travelled; distant ones cut, to avoid a rushed flight
      if (Math.abs(index - journey.u) > 1.5) return jump(index)
      const length = STOPS[Math.max(index, Math.round(journey.u))].length
      scroller.to(scrollFor(index), Math.min(4.5, 1 + length * 1.2), true)
    }

    // A visitor who takes over with wheel, touch or keys stops any guided flight
    const stop = () => scroller.cancel()
    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('touchstart', stop, { passive: true })

    return () => {
      ScrollTrigger.removeEventListener('refresh', snap)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchstart', stop)
      gsap.killTweensOf(window)
      context.revert()
    }
  }, [animated, journey, track])

  return api
}
