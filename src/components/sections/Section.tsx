import type { ReactNode } from 'react'

type Tone = 'white' | 'porcelain' | 'ink' | 'coffee'

interface Props {
  id: string
  number: string
  eyebrow: string
  title: ReactNode
  tone?: Tone
  children: ReactNode
  intro?: string
  /** Keep the heading block narrow, or let it run wide */
  wide?: boolean
}

const SURFACE: Record<Tone, string> = {
  white: 'bg-white text-ink',
  porcelain: 'surface-porcelain grain grain-light text-ink',
  ink: 'atmos-dark grain grain-dark text-ivory',
  coffee: 'atmos-coffee grain grain-dark text-ivory',
}

/** Shared frame for the editorial sections: numbered eyebrow, large display heading. */
export function Section({ id, number, eyebrow, title, tone = 'white', intro, children, wide }: Props) {
  const dark = tone === 'ink' || tone === 'coffee'
  return (
    <section id={id} data-tone={dark ? 'ink' : undefined} aria-labelledby={`${id}-title`} className={`${SURFACE[tone]} overflow-hidden px-5 py-24 md:px-10 md:py-36`}>
      <div className="mx-auto max-w-[90rem]">
        <header data-reveal className={wide ? 'max-w-5xl' : 'max-w-3xl'}>
          <p className={`eyebrow flex items-center gap-3 ${dark ? 'text-ivory/70' : 'text-coffee'}`}>
            <span aria-hidden className="font-serif text-lg tracking-normal text-orange normal-case">{number}</span>
            <span aria-hidden className="h-px w-8 bg-orange" />
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="display mt-6 text-[clamp(2.4rem,5.6vw,5.2rem)]">
            {title}
          </h2>
          {intro && <p className={`mt-8 max-w-lg text-base leading-[1.75] ${dark ? 'text-ivory/70' : 'text-graphite'}`}>{intro}</p>}
        </header>
        <div className="mt-16 md:mt-24">{children}</div>
      </div>
    </section>
  )
}
