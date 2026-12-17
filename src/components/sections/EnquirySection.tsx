import { useState } from 'react'

/** Enquiries are emailed to the portfolio owner through FormSubmit (no account or server needed). */
const ENDPOINT = 'https://formsubmit.co/ajax/esebagbondaniel@gmail.com'

type Status = 'idle' | 'sending' | 'sent' | 'failed'
type Errors = Partial<Record<'name' | 'email' | 'phone' | 'message', string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+\d][\d\s().-]{5,}$/

function validate(v: Record<string, string>): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!EMAIL.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.phone.trim() && !PHONE.test(v.phone.trim())) e.phone = 'Please enter a valid phone number, or leave it empty.'
  if (v.message.length > 2000) e.message = 'Please keep the message under 2000 characters.'
  return e
}

const field = 'mt-2 w-full rounded-xl border border-sand bg-white px-4 py-3.5 text-base text-ink shadow-[inset_0_2px_4px_rgba(48,34,28,0.06)] transition-[border-color,box-shadow] duration-200 placeholder:text-stone-warm hover:border-stone-warm focus:border-orange focus:shadow-[inset_0_2px_4px_rgba(48,34,28,0.06),0_0_0_4px_rgba(199,122,69,0.18)] focus:outline-none aria-[invalid=true]:border-[#b0402a] aria-[invalid=true]:shadow-[0_0_0_4px_rgba(176,64,42,0.12)]'
const label = 'eyebrow text-[10px] text-coffee'

export function EnquirySection() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const values = { name: String(data.get('name') ?? ''), email: String(data.get('email') ?? ''), phone: String(data.get('phone') ?? ''), message: String(data.get('message') ?? '') }
    const found = validate(values)
    setErrors(found)
    setStatus('idle')
    if (Object.keys(found).length) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      return
    }
    // Honeypot: real people never fill this in
    if (data.get('_gotcha')) return
    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ...values, _subject: 'New SOLENNE enquiry', _template: 'table', _captcha: 'false' }) })
      const result = await res.json().catch(() => null)
      // Only report success when the service itself confirms it
      if (!res.ok || !result || (result.success !== true && result.success !== 'true')) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const err = (k: keyof Errors) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-error` } : {})
  const msg = (k: keyof Errors) =>
    errors[k] && (
      <p id={`${k}-error`} className="mt-1 text-sm text-[#a3341f]">
        {errors[k]}
      </p>
    )

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-white px-5 py-24 md:px-10 md:py-36">
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 h-[38rem] w-[38rem] rounded-full bg-orange/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-52 -left-32 h-[32rem] w-[32rem] rounded-full bg-coffee/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-[90rem] gap-16 lg:grid-cols-12 lg:gap-8">
        <header data-reveal className="lg:col-span-6">
          <p className="eyebrow flex items-center gap-3 text-coffee">
            <span aria-hidden className="font-serif text-lg tracking-normal text-orange normal-case">12</span>
            <span aria-hidden className="h-px w-8 bg-orange" />
            Enquiry
          </p>
          <h2 id="contact-title" className="display mt-6 text-[clamp(2.8rem,7.2vw,6.4rem)]">
            Experience <em>SOLENNE.</em>
          </h2>
          <p className="mt-10 max-w-md font-serif text-2xl leading-snug font-light text-graphite md:text-[1.7rem]">
            You have walked the house. If it raised a question about the concept, the drawings or the idea behind them, leave a note.
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-graphite/80">SOLENNE is an independent architectural concept. There is no property to buy or view, so this form is for questions and conversation only.</p>
        </header>

        <form data-reveal onSubmit={submit} noValidate aria-describedby="form-status" className="rounded-[2rem] bg-gradient-to-b from-white to-paper p-6 shadow-[0_2px_0_#fff_inset,0_50px_90px_-45px_rgba(48,34,28,0.6),0_0_0_1px_rgba(166,156,140,0.35)] md:p-10 lg:col-span-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="name" className={label}>Full name</label>
              <input id="name" name="name" type="text" autoComplete="name" required placeholder="Your name" className={field} {...err('name')} />
              {msg('name')}
            </div>
            <div>
              <label htmlFor="email" className={label}>Email</label>
              <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={field} {...err('email')} />
              {msg('email')}
            </div>
          </div>
          <div className="mt-6">
            <label htmlFor="phone" className={label}>Phone <span className="font-normal tracking-normal text-stone-warm normal-case">(optional)</span></label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+" className={field} {...err('phone')} />
            {msg('phone')}
          </div>
          <div className="mt-6">
            <label htmlFor="message" className={label}>Message <span className="font-normal tracking-normal text-stone-warm normal-case">(optional)</span></label>
            <textarea id="message" name="message" rows={5} placeholder="What would you like to ask?" className={`${field} resize-y`} {...err('message')} />
            {msg('message')}
          </div>
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button type="submit" disabled={status === 'sending'} className="btn btn-dark min-h-14 px-9">
              {status === 'sending' ? 'Sending…' : 'Send enquiry'} <span aria-hidden>→</span>
            </button>
          </div>
          <div id="form-status" role="status" aria-live="polite" className="mt-6 text-sm">
            {status === 'sent' && <p className="rounded-xl bg-[#eef3e6] p-4 text-graphite">Thank you. Your message has been sent.</p>}
            {status === 'failed' && <p className="rounded-xl bg-[#f8e7e2] p-4 text-[#8a2f22]">Your message could not be sent. Please try again in a moment.</p>}
          </div>
        </form>
      </div>
    </section>
  )
}
