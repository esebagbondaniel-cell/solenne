import { useEffect, useRef } from 'react'

export type LegalKind = 'terms' | 'privacy'

const COPY: Record<LegalKind, { title: string; body: string[] }> = {
  terms: {
    title: 'Terms',
    body: [
      'SOLENNE is an independent architectural concept and a digital experience. The residence, "The Urban Sanctuary", is fictional.',
      'Nothing on this site is an offer to sell, let or build a property, and no address, price, availability or construction status is stated or implied.',
      'Areas and descriptions are conceptual and taken from the 3D model. They are not construction documents and must not be relied on for design, costing or construction.',
      'The 3D views are generated from the same model, in the browser. Please do not reproduce the design as your own without permission.',
    ],
  },
  privacy: {
    title: 'Privacy',
    body: [
      'This site does not use analytics, advertising trackers or cookies of its own.',
      'Fonts are loaded from Google Fonts, so your browser contacts Google to fetch them.',
      'The enquiry form sends the name, email, optional phone number and message you enter to the FormSubmit service, which emails them to the site owner so they can reply. Nothing is sent until you press Send enquiry.',
    ],
  },
}

/** Short, honest legal text in a native dialog (focus trap, Escape and backdrop handled by the browser). */
export function LegalDialog({ kind, onClose }: { kind: LegalKind | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (kind && !dialog.open) dialog.showModal()
    if (!kind && dialog.open) dialog.close()
  }, [kind])

  const copy = kind ? COPY[kind] : null
  return (
    <dialog
      ref={ref}
      aria-labelledby="legal-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-w-lg rounded-3xl bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/70"
    >
      {copy && (
        <div className="p-6 md:p-8">
          <h2 id="legal-title" className="font-serif text-3xl">{copy.title}</h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-graphite">
            {copy.body.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <button type="button" onClick={onClose} className="mt-6 min-h-11 cursor-pointer rounded-full border border-obsidian px-6 text-sm hover:bg-obsidian hover:text-ivory">
            Close
          </button>
        </div>
      )}
    </dialog>
  )
}
