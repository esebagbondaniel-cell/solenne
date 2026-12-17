import { SPACES, stopIndex } from '../../content/site'
import { Figure } from '../ui/Figure'
import { Section } from './Section'

export function SpacesSection({ show3d, onExploreStop }: { show3d: boolean; onExploreStop: (index: number) => void }) {
  return (
    <Section id="spaces" number="08" eyebrow="Spaces" tone="ink" wide title={<>Spaces designed for <em>living.</em></>} intro="Each image is rendered from the 3D model of the house.">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {SPACES.map((s) => (
          <li key={s.title} data-reveal className="group relative isolate aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink shadow-[0_40px_70px_-35px_rgba(0,0,0,0.9)] sm:aspect-[3/4] lg:aspect-[2/3]">
            <Figure src={s.image} alt={s.alt} fill className="absolute inset-0" imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]" />
            {/* Same construction as the reference: a heavily blurred band that darkens towards the bottom edge */}
            <div className="absolute inset-x-0 bottom-0 flex min-h-[34%] flex-col justify-end bg-[linear-gradient(to_bottom,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.55)_38%,rgba(0,0,0,0.88)_100%)] px-6 pt-7 pb-7 text-white backdrop-blur-[16px] md:px-7 md:pb-8">
              <p className="text-base leading-[1.5] font-medium tracking-[-0.01em] text-white md:text-[1.05rem]">{s.text}</p>
              <div className="mt-4 flex items-end justify-between gap-4 border-t border-white/25 pt-4">
                <div>
                  <h3 className="font-serif text-xl leading-none font-bold tracking-[-0.02em] uppercase md:text-2xl">{s.title}</h3>
                  <p className="mt-2 text-sm text-white/65">{s.label}</p>
                </div>
                {show3d && (
                  <button type="button" onClick={() => onExploreStop(stopIndex(s.stop))} className="btn btn-glass h-11 min-h-11 shrink-0 px-5 text-xs" aria-label={`Explore ${s.title} in 3D`}>
                    Explore Space <span aria-hidden>→</span>
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
