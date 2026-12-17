import { useState, type ReactNode } from 'react'
import { scrollToId, scrollToTop } from '../../utils/scrollTo'
import { LegalDialog, type LegalKind } from './LegalDialog'

const EXPLORE = [
  { id: 'architecture', label: 'Architecture' },
  { id: 'spaces', label: 'The Spaces' },
  { id: 'materials', label: 'Materials' },
  { id: 'philosophy', label: 'About SOLENNE' },
  { id: 'contact', label: 'Contact' },
]

const icon = 'h-[18px] w-[18px]'
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Add an `href` to any of these when the account exists; without one it renders as a plain icon. */
const SOCIAL: { name: string; href?: string; svg: ReactNode }[] = [
  {
    name: 'Instagram',
    svg: (
      <svg viewBox="0 0 24 24" className={icon} {...stroke}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Pinterest',
    svg: (
      <svg viewBox="0 0 24 24" className={icon} {...stroke}>
        <circle cx="12" cy="12" r="9" />
        <path d="M10.6 20.5 13 9.8M9.3 14.2c-1.2-2.8.9-5.7 3.7-5.7 2.2 0 3.4 1.6 3.1 3.5-.3 1.9-1.5 3.5-3.1 3.5-.9 0-1.5-.5-1.7-1.2" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    svg: (
      <svg viewBox="0 0 24 24" className={icon} {...stroke}>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="m10 9.2 5 2.8-5 2.8Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    svg: (
      <svg viewBox="0 0 24 24" className={icon} {...stroke}>
        <path d="M6.5 9.5v8M6.5 6.2v.1M10.5 17.5v-8m0 4c0-2.3 1.4-4 3.5-4s3 1.5 3 3.5v4.5" />
      </svg>
    ),
  },
]

const heading = 'text-[13px] font-medium tracking-[0.08em] text-ivory uppercase'
const item = 'text-[15px] text-ivory/55 transition-colors duration-300 hover:text-orange'
const legalLink = 'cursor-pointer tracking-[0.06em] transition-colors duration-300 hover:text-ivory'

export function SiteFooter() {
  const [legal, setLegal] = useState<LegalKind | null>(null)

  return (
    <footer data-tone="ink" className="atmos-dark grain grain-dark relative overflow-hidden text-ivory" aria-label="Site footer">
      <div className="mx-auto max-w-[90rem] px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-10">
          <div>
            <p className="text-2xl font-extrabold tracking-[0.04em]">SOLENNE</p>
            <p className="mt-5 max-w-sm text-[17px] leading-[1.45] text-ivory/60">
              A contemporary <span className="text-orange">single-storey residence</span> built around a courtyard: an independent architectural concept, explored in 3D.
            </p>
            <p className={`${heading} mt-9`}>Follow</p>
            <ul className="mt-4 flex gap-3" aria-label="Social media">
              {SOCIAL.map((s) => {
                const cls = 'flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.07] text-ivory transition-colors duration-300'
                return (
                  <li key={s.name}>
                    {s.href ? (
                      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className={`${cls} hover:border-orange hover:bg-orange`}>
                        {s.svg}
                      </a>
                    ) : (
                      <span aria-hidden="true" title={s.name} className={cls}>
                        {s.svg}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          <nav aria-label="Explore" className="grid content-start gap-4">
            <h2 className={heading}>Explore</h2>
            <ul className="grid gap-3.5">
              {EXPLORE.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    className={item}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToId(l.id)
                    }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid content-start gap-4">
            <h2 className={heading}>The Residence</h2>
            <ul className="grid gap-3.5 text-[15px] text-ivory/55">
              <li className="text-ivory">SOLENNE</li>
              <li>The Urban Sanctuary</li>
              <li>Contemporary single-storey residence</li>
              <li>Fictional modern urban setting</li>
              <li>
                <a
                  href="#specifications"
                  className={`${item} underline decoration-ivory/25 underline-offset-4`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId('specifications')
                  }}
                >
                  Property details
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 text-[12px] text-ivory/45 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-3xl leading-relaxed tracking-[0.05em] uppercase">
            © 2026 SOLENNE — INDEPENDENT ARCHITECTURAL CONCEPT · FICTIONAL RESIDENCE · DIGITAL EXPERIENCE.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button type="button" className={legalLink} onClick={() => setLegal('terms')}>
              Terms
            </button>
            <button type="button" className={legalLink} onClick={() => setLegal('privacy')}>
              Privacy
            </button>
            <button type="button" className={legalLink} onClick={scrollToTop}>
              Back to top ↑
            </button>
          </div>
        </div>
      </div>

      {/* Decorative wordmark: solid bold lettering that fades into the dark and is cropped by the bottom edge */}
      <div aria-hidden="true" className="pointer-events-none mt-8 select-none md:mt-12">
        <svg viewBox="0 0 1000 175" className="block w-full" preserveAspectRatio="xMidYMax meet">
          <defs>
            <linearGradient id="wordmark-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f4efe7" />
              <stop offset="0.5" stopColor="#8d877d" />
              <stop offset="1" stopColor="#262622" />
            </linearGradient>
          </defs>
          <text x="20" y="196" textLength="960" lengthAdjust="spacingAndGlyphs" fill="url(#wordmark-fill)" style={{ font: '800 215px "Inter", "Helvetica Neue", Arial, sans-serif' }}>
            SOLENNE
          </text>
        </svg>
      </div>
      <LegalDialog kind={legal} onClose={() => setLegal(null)} />
    </footer>
  )
}
