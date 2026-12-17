import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

/** Fades marked elements up once as they enter the screen. Elements carry data-reveal. */
export function useReveal() {
  useEffect(() => {
    if (!document.documentElement.classList.contains('motion-ok')) return
    const context = gsap.context(() => {
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (elements) =>
          gsap.to(elements, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power2.out', overwrite: true }),
      })
    })
    return () => context.revert()
  }, [])
}
