'use client'

import { useState } from 'react'

// Posts to /api/contact (saved in MongoDB, emailed to training@ via lib/contact-mail.ts).
const SERVICE = 'Mentorship: training and courses'

type Who = 'me' | 'team'

const field =
  'w-full rounded-xl border border-a-line bg-a-card px-4 py-3 text-[15px] text-a-ink placeholder:text-a-muted/70 outline-none transition focus:border-a-brand focus:ring-4 focus:ring-a-brand/15'

/** Course enquiry form used on the Academy pages. */
export default function EnquiryForm({ course, defaultWho = 'me', title = 'Talk to a course advisor', subtitle }: {
  /** Course title the enquiry is about; omitted on the Academy home page. */
  course?: string
  defaultWho?: Who
  title?: string
  subtitle?: string
}) {
  const [who, setWho] = useState<Who>(defaultWho)
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  const [sentTo, setSentTo] = useState({ name: '', email: '' })

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const get = (k: string) => String(form.get(k) ?? '').trim()
    const note = get('note')
    const message = [
      course ? `Course enquiry: ${course}` : 'Academy enquiry',
      `For: ${who === 'me' ? 'myself' : 'my team'}`,
      note && `\n${note}`,
    ].filter(Boolean).join('\n')

    setState('sending')
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: get('name'), email: get('email'), phone: get('phone'), company: who === 'team' ? get('company') : '',
          service: SERVICE, message, website: get('website'),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.success) throw new Error(data.error || 'Something went wrong. Please try again.')
      setSentTo({ name: get('name').split(' ')[0], email: get('email') })
      setState('sent')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setState('error')
    }
  }

  if (state === 'sent') {
    return (
      <div className="rounded-3xl border border-a-line bg-a-card p-8 text-center shadow-[0_24px_60px_-30px_rgba(23,24,28,0.25)]" role="status">
        <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-a-success-soft text-a-success">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
        </span>
        <p className="font-display text-2xl text-a-ink">Thank you{sentTo.name ? `, ${sentTo.name}` : ''}.</p>
        <p className="mt-2 text-a-muted">
          A course advisor will write to <span className="font-semibold text-a-ink">{sentTo.email}</span> with the details{course ? ` for ${course}` : ''}.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border border-a-line bg-a-card p-6 md:p-7 shadow-[0_24px_60px_-30px_rgba(23,24,28,0.25)]">
      <p className="font-display text-2xl text-a-ink">{title}</p>
      {subtitle && <p className="mt-1.5 text-sm text-a-muted">{subtitle}</p>}

      <div role="radiogroup" aria-label="Who is the course for?" className="mt-5 grid grid-cols-2 gap-1 rounded-xl bg-a-sunk p-1">
        {([['me', 'For me'], ['team', 'For my team']] as [Who, string][]).map(([id, label]) => (
          <button key={id} type="button" role="radio" aria-checked={who === id} onClick={() => setWho(id)}
            className={`rounded-lg py-2 text-sm font-semibold transition ${who === id ? 'bg-a-card text-a-ink shadow-sm ring-1 ring-a-line' : 'text-a-muted hover:text-a-ink'}`}>
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-3">
        <label className="block">
          <span className="sr-only">Full name</span>
          <input name="name" required maxLength={100} autoComplete="name" placeholder="Full name" className={field} />
        </label>
        <label className="block">
          <span className="sr-only">Email</span>
          <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="Email" className={field} />
        </label>
        <label className="block">
          <span className="sr-only">Phone (optional)</span>
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="Phone (optional)" className={field} />
        </label>
        {who === 'team' && (
          <label className="block">
            <span className="sr-only">Company</span>
            <input name="company" maxLength={120} autoComplete="organization" placeholder="Company" className={field} />
          </label>
        )}
        <label className="block">
          <span className="sr-only">Anything we should know? (optional)</span>
          <textarea name="note" rows={2} maxLength={2000} placeholder={who === 'team' ? 'Team size, roles, timeline (optional)' : 'Your background and goal (optional)'} className={`${field} resize-none`} />
        </label>
        {/* Honeypot: hidden from people, often filled by bots. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </div>

      {state === 'error' && <p className="mt-3 text-sm font-medium text-red-600 dark:text-red-400" role="alert">{error}</p>}

      <button type="submit" disabled={state === 'sending'}
        className="mt-5 w-full rounded-xl bg-a-ink py-3.5 font-semibold text-a-paper transition hover:bg-a-brand hover:text-a-on-brand disabled:opacity-60">
        {state === 'sending' ? 'Sending…' : course ? 'Get the syllabus & fees' : 'Send enquiry'}
      </button>
      <p className="mt-3 text-center text-xs text-a-muted">No spam. One advisor, one reply.</p>
    </form>
  )
}
