import { useEffect, useState } from 'react'
import { scrollToId } from '../../utils/scrollTo'
import { LiquidGlass } from '../ui/LiquidGlass'

const LINKS = [
  { id: 'residence', label: 'Residence' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'spaces', label: 'Spaces' },
  { id: 'materials', label: 'Materials' },
  { id: 'contact', label: 'Contact' },
]

/** Dark over the cinematic story, ivory once the editorial sections begin. */
export function SiteHeader({ show3d }: { show3d: boolean }) {
  const [dark, setDark] = useState(true)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      // Whatever sits just under the header decides its tone
      const under = document.elementFromPoint(window.innerWidth / 2, 96)
      setDark(!!under?.closest('[data-tone="ink"], #residence'))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }

  const link = dark || open ? 'hover:text-orange' : 'hover:text-orange'

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-8">
      <LiquidGlass
        radius={open ? 28 : 32}
        bezel={20}
        depth={26}
        className={`pointer-events-auto mx-auto max-w-[90rem] transition-colors duration-500 ${dark || open ? 'bg-ink/45 text-ivory' : 'liquid-glass-light bg-white/45 text-ink'}`}
      >
      <div className="flex h-16 items-center justify-between pr-4 pl-6 md:pr-3 md:pl-8">
        <a href="#residence" onClick={go('residence')} className="font-serif text-xl tracking-[0.34em]" aria-label="SOLENNE, start of page">
          SOLENNE
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-[13px] md:flex">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} className={`transition-colors ${link}`}>
              {l.label}
            </a>
          ))}
          {show3d && (
            <a href="#residence" onClick={go('residence')} className={`btn btn-dark min-h-10 px-5 text-xs ${dark ? 'ring-1 ring-white/25' : ''}`}>
              Explore Residence
            </a>
          )}
        </nav>
        <button
          type="button"
          className="flex h-11 w-11 cursor-pointer items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 h-px w-6 bg-current transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 h-px w-6 bg-current transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="flex flex-col gap-1 px-6 pb-6 md:hidden">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} className="border-b border-ivory/10 py-3 font-serif text-2xl">
              {l.label}
            </a>
          ))}
          {show3d && (
            <a href="#residence" onClick={go('residence')} className="btn btn-dark mt-4 ring-1 ring-white/25">
              Explore Residence
            </a>
          )}
        </nav>
      )}
      </LiquidGlass>
    </header>
  )
}
