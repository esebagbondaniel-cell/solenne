import { Figure } from '../ui/Figure'
import { Section } from './Section'

const POINTS = [
  ['One storey', 'Every room sits on a single level, with the courtyard, terrace or garden directly alongside.'],
  ['A courtyard at the centre', 'The plan wraps a 12 by 10 metre garden and pool, so daylight reaches every wing.'],
  ['Calm materials', 'Travertine, concrete, oak, bronze and glass, kept to a short list and used honestly.'],
]

export function PhilosophySection() {
  return (
    <Section id="philosophy" number="06" eyebrow="Philosophy" wide title={<>Designed around the <em>experience</em> of living.</>}>
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div data-reveal className="lg:col-span-7 lg:col-start-1">
          <Figure src="/images/philosophy.webp" alt="Courtyard and living wing of the SOLENNE residence at dusk, rendered from the 3D model" className="overflow-hidden rounded-[2rem] shadow-[0_40px_70px_-40px_rgba(48,34,28,0.7)]" />
        </div>
        <div className="flex flex-col justify-between gap-14 lg:col-span-4 lg:col-start-9 lg:pt-24">
          <p data-reveal className="font-serif text-[1.7rem] leading-[1.25] font-light text-graphite md:text-[2rem]">
            SOLENNE is an architectural concept for a private house in a dense city: quiet from the street, <em className="text-coffee">open to the sky</em> from the inside.
          </p>
          <dl className="space-y-8">
            {POINTS.map(([t, d], i) => (
              <div key={t} data-reveal className="grid grid-cols-[2.5rem_1fr] gap-4">
                <span aria-hidden className="font-serif text-2xl text-orange">0{i + 1}</span>
                <div>
                  <dt className="text-sm font-bold tracking-wide">{t}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-graphite">{d}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
