import { scroller } from './scroller'

/** Smoothly scrolls to a section by id (instantly when reduced motion is requested). */
export function scrollToId(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  const y = id === 'residence' ? target.offsetTop : target.getBoundingClientRect().top + window.scrollY - 84
  history.replaceState(null, '', `#${id}`)
  scroller.to(y, 1.4)
}

export function scrollToTop() {
  history.replaceState(null, '', window.location.pathname)
  scroller.to(0, 1.6)
}
