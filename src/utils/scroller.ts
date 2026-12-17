
import type LenisType from 'lenis'

type ScrollEngine = {
  gsap: typeof import('gsap').default
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger
  ScrollToPlugin: typeof import('gsap/ScrollToPlugin').ScrollToPlugin
  Lenis: typeof import('lenis').default
}

let enginePromise: Promise<ScrollEngine> | null = null
let lenis: LenisType | null = null
let guided = false
let tick: ((time: number) => void) | null = null
let disposed = false
let engine: ScrollEngine | null = null

const reduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

async function loadEngine(): Promise<ScrollEngine> {
  if (!enginePromise) {
    enginePromise = Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/ScrollToPlugin'),
      import('lenis'),
    ]).then(([gsapModule, triggerModule, scrollToModule, lenisModule]) => {
      const gsap = gsapModule.default
      const ScrollTrigger = triggerModule.ScrollTrigger
      const ScrollToPlugin = scrollToModule.ScrollToPlugin

      gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

      return {
        gsap,
        ScrollTrigger,
        ScrollToPlugin,
        Lenis: lenisModule.default,
      }
    }).catch((error) => {
      enginePromise = null
      throw error
    })
  }

  return enginePromise
}

function nativeScroll(y: number, smooth: boolean) {
  window.scrollTo({
    top: y,
    behavior: smooth && !reduced() ? 'smooth' : 'auto',
  })
}

export const scroller = {
  start() {
    disposed = false

    if (
      lenis ||
      reduced() ||
      window.matchMedia('(pointer: coarse)').matches
    ) return

    void loadEngine().then((loaded) => {
      if (disposed || lenis || reduced() ||
          window.matchMedia('(pointer: coarse)').matches) return

      engine = loaded

      const instance = new loaded.Lenis({
        autoRaf: false,
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.9,
        syncTouch: false,
      })

      instance.on('scroll', loaded.ScrollTrigger.update)

      tick = (time) => instance.raf(time * 1000)
      loaded.gsap.ticker.add(tick)
      loaded.gsap.ticker.lagSmoothing(0)

      lenis = instance
    }).catch((error) => {
      console.error('SOLENNE scrolling engine failed to load:', error)
    })
  },

  stopEngine() {
    disposed = true

    if (tick && engine) engine.gsap.ticker.remove(tick)

    lenis?.destroy()
    lenis = null
    guided = false
    tick = null
    engine = null
  },

  lock(locked: boolean) {
    if (!lenis) return
    if (locked) lenis.stop()
    else lenis.start()
  },

  get smooth() {
    return lenis !== null
  },

  jump(y: number) {
    if (lenis) {
      lenis.scrollTo(y, { immediate: true, force: true })
    } else {
      nativeScroll(y, false)
    }
  },

  to(y: number, duration: number, linear = false) {
    if (reduced()) {
      nativeScroll(y, false)
      return
    }

    if (lenis) {
      guided = true
      lenis.scrollTo(y, {
        duration,
        force: true,
        easing: linear
          ? (t) => t
          : (t) => 1 - Math.pow(1 - t, 3),
        onComplete: () => (guided = false),
      })
      return
    }

    if (engine) {
      engine.gsap.killTweensOf(window)
      engine.gsap.to(window, {
        scrollTo: { y, autoKill: !linear },
        duration,
        ease: linear ? 'none' : 'power2.inOut',
        overwrite: true,
      })
      return
    }

    nativeScroll(y, true)
  },

  cancel() {
    engine?.gsap.killTweensOf(window)

    if (lenis && guided) {
      guided = false
      lenis.scrollTo(lenis.scroll, {
        immediate: true,
        force: true,
      })
    }
  },
}
