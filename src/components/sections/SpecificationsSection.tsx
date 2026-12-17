import { DIM } from '../../config/dimensions'
import { GROSS_AREA } from '../../config/plan'
import { Section } from './Section'

const c = DIM.courtyard
const p = DIM.pool

/** Secondary figures: value, unit, label. All taken from the model. */
const FIGURES: [string, string, string][] = [
  ['4', 'bedrooms', 'A four-bedroom concept'],
  [`${c.maxX - c.minX} × ${c.maxZ - c.minZ}`, 'm', 'Open courtyard'],
  [`${p.maxX - p.minX} × ${p.maxZ - p.minZ}`, 'm', 'Pool in the courtyard'],
  ['2', 'cars', 'Covered parking'],
]

export function SpecificationsSection() {
  return (
    <Section id="specifications" number="11" eyebrow="Specifications" tone="coffee" wide title={<>The house in <em>numbers.</em></>}>
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div data-reveal className="lg:col-span-7">
          <p className="eyebrow text-ivory/60">Gross floor area</p>
          <p className="mt-2 flex items-baseline gap-3 font-serif leading-[0.8] font-light tabular-nums">
            <span className="bg-gradient-to-b from-[#f4efe7] to-[#c77a45] bg-clip-text text-[clamp(8rem,24vw,19rem)] text-transparent">{Math.round(GROSS_AREA)}</span>
            <span className="text-[clamp(2rem,5vw,4rem)] text-orange">m²</span>
          </p>
          <p className="mt-10 flex items-baseline gap-4">
            <span className="font-serif text-6xl font-light text-ivory tabular-nums md:text-7xl">≈ 485</span>
            <span className="text-sm text-ivory/70">m² net internal area</span>
          </p>
        </div>
        <dl className="grid grid-cols-2 content-end gap-x-6 gap-y-14 lg:col-span-4 lg:col-start-9">
          {FIGURES.map(([v, u, l]) => (
            <div key={l} data-reveal className="flex flex-col">
              <dt className="order-2 mt-2 text-xs leading-snug text-ivory/65">{l}</dt>
              <dd className="font-serif text-4xl leading-none font-light tabular-nums md:text-5xl">
                {v}
                <span className="ml-1.5 font-sans text-xs tracking-wider text-orange">{u}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p data-reveal className="mt-20 flex max-w-xl gap-3 text-sm leading-relaxed text-ivory/65">
        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
        <span>
          <strong className="font-semibold text-ivory">Conceptual figures.</strong> These numbers describe a design concept and come from the 3D model. SOLENNE is not for sale, is not under construction, and has no price, owner or address.
        </span>
      </p>
    </Section>
  )
}
