import { MATERIALS } from '../../content/site'
import { Figure } from '../ui/Figure'
import { Section } from './Section'

/** Staggered heights give the row a rhythm without changing any image's aspect ratio. */
const OFFSET = ['lg:mt-0', 'lg:mt-16', 'lg:mt-6', 'lg:mt-24', 'lg:mt-10']

export function MaterialsSection() {
  return (
    <Section id="materials" number="09" eyebrow="Materials" tone="porcelain" wide title={<>The character of every <em>material.</em></>} intro="A short palette, chosen for how it ages and how it takes light. These are design intentions, not product specifications.">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-5 lg:gap-x-6">
        {MATERIALS.map((m, i) => (
          <li key={m.title} data-reveal className={`group ${OFFSET[i]} ${i === 4 ? 'col-span-2 lg:col-span-1' : ''}`}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-sand shadow-[0_30px_50px_-28px_rgba(48,34,28,0.65),0_0_0_1px_rgba(73,51,40,0.12)] transition-[transform,box-shadow] duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_44px_60px_-28px_rgba(48,34,28,0.7),0_0_0_1px_rgba(73,51,40,0.18)]">
              <Figure src={m.image} alt={m.alt} fill imgClassName="transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]" className="absolute inset-0" />
              {/* Soft light that drifts across the surface on hover */}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-espresso/35 opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
              <div aria-hidden className="absolute inset-0 rounded-[1.4rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-30px_40px_-30px_rgba(48,34,28,0.5)]" />
            </div>
            <p className="mt-5 flex items-baseline gap-3">
              <span aria-hidden className="font-serif text-sm text-orange">0{i + 1}</span>
              <span className="font-serif text-3xl font-medium">{m.title}</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-graphite">{m.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
