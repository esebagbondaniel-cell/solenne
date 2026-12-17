import { Figure } from '../ui/Figure'
import { Section } from './Section'

export function UrbanSettingSection() {
  return (
    <Section id="setting" number="10" eyebrow="Urban setting" wide title={<>A private sanctuary <em>within</em> the city.</>}>
      <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
        <div data-reveal className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
          <Figure src="/images/urban.webp" alt="The street front of the SOLENNE residence at dusk, rendered from the 3D model" className="overflow-hidden rounded-[2rem] shadow-[0_40px_70px_-40px_rgba(48,34,28,0.7)]" />
        </div>
        <div data-reveal className="space-y-6 text-base leading-[1.8] text-graphite lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:pb-10">
          <p>The house sits on an imagined city plot. To the street it shows travertine, concrete and a single front door; all of the openness is turned inward to the courtyard and outward to the terrace.</p>
          <p>The setting is fictional. It is a way of testing how a single-storey house can feel private, bright and generous while its neighbours are close.</p>
          <p className="flex items-center gap-3 text-sm text-stone-warm"><span aria-hidden className="h-px w-8 bg-orange" />No real address or location is intended.</p>
        </div>
      </div>
    </Section>
  )
}
