'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { LearnerStory, Outcome } from '@/data/learner-stories.data'
import { allCourses, courseHref } from '@/data/training.data'
import { programs } from '@/data/programs.data'

const CYCLE_MS = 8000
// Catalogue courses, as counted everywhere else on the site (the 12-week cohort is a separate program).
const COURSE_COUNT = allCourses.length + programs.length

const STAMP: Record<Outcome['kind'], string> = { hired: 'Hired', promoted: 'Promoted', upskilled: 'Upskilled' }
const AVATAR_TONES = [
  'from-cyan-300 to-blue-600',
  'from-amber-200 to-rose-500',
  'from-violet-300 to-indigo-600',
  'from-emerald-200 to-teal-600',
]

const courseOf = (id: string) => programs.find((p) => p.id === id) ?? allCourses.find((c) => c.id === id)
const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).join('').replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase()

function Avatar({ s, i, size }: { s: LearnerStory; i: number; size: number }) {
  if (s.photo) {
    return <Image src={s.photo} alt="" width={size} height={size} className="rounded-full object-cover ring-2 ring-white/15" style={{ width: size, height: size }} />
  }
  return (
    <span aria-hidden="true" style={{ width: size, height: size, fontSize: size * 0.36 }}
      className={`shrink-0 inline-flex items-center justify-center rounded-full bg-gradient-to-br ${AVATAR_TONES[i % AVATAR_TONES.length]} font-bold text-slate-950 ring-2 ring-white/15`}>
      {initials(s.name)}
    </span>
  )
}

/** The quote, with the `highlight` phrase marked in gold. */
function Quote({ s }: { s: LearnerStory }) {
  const at = s.highlight ? s.quote.indexOf(s.highlight) : -1
  if (at < 0) return <>{s.quote}</>
  return (
    <>
      {s.quote.slice(0, at)}
      <mark className="bg-transparent text-white bg-[linear-gradient(transparent_60%,rgba(252,211,77,0.38)_60%)] px-0.5">{s.highlight}</mark>
      {s.quote.slice(at + s.highlight!.length)}
    </>
  )
}

const outcomeLine = (o: Outcome) => ('company' in o && o.company ? `${o.role}, ${o.company}` : o.role)

/**
 * Homepage testimonials from learners: one featured story (quote, then the before → trained → now journey)
 * and a selector of all stories that cycles until the visitor takes over.
 */
export default function LearnerStories({ stories }: { stories: LearnerStory[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (paused || !visible || stories.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setTimeout(() => setActive((a) => (a + 1) % stories.length), CYCLE_MS)
    return () => window.clearTimeout(id)
  }, [active, paused, visible, stories.length])

  if (!stories.length) return null

  const s = stories[active]
  const course = courseOf(s.courseId)
  const hired = stories.filter((x) => x.outcome.kind === 'hired').length
  const drafts = stories.some((x) => x.draft)

  const onKey = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const n = (active + step + stories.length) % stories.length
    setActive(n)
    tabs.current[n]?.focus()
  }

  return (
    <section ref={ref} id="stories" aria-labelledby="stories-title" className="relative py-28 bg-deck overflow-hidden scroll-mt-20">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-amber-300/[0.06] blur-3xl pointer-events-none" aria-hidden="true" />

      <div className="relative container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {drafts && (
            <p className="mb-8 rounded-xl border border-dashed border-amber-300/50 bg-amber-300/10 px-4 py-3 font-mono text-xs text-amber-200">
              Development preview: these are sample stories (draft: true in data/learner-stories.data.ts). They are hidden on the live site until replaced with real ones.
            </p>
          )}

          {/* heading */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10 mb-14">
            <div className="max-w-2xl">
              <p className="kicker mb-4">Learner stories</p>
              <h2 id="stories-title" className="text-4xl md:text-6xl font-bold text-white leading-[1.05] tracking-tight">
                From the classroom<br />
                <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-cyan-200 bg-clip-text text-transparent">to the offer letter.</span>
              </h2>
              <p className="text-lg text-white/65 mt-5 leading-relaxed">
                Students and early-career engineers who trained with us, built real projects, and walked into new roles.
              </p>
            </div>
            <dl className="flex gap-10 shrink-0">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 mb-1">Hired into new roles</dt>
                <dd className="text-5xl font-bold text-white tabular-nums">{hired}<span className="text-white/30 text-3xl">/{stories.length}</span></dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45 mb-1">Courses to start from</dt>
                <dd className="text-5xl font-bold text-amber-300 tabular-nums">{COURSE_COUNT}</dd>
              </div>
            </dl>
          </div>

          <div
            className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px] gap-6 lg:gap-8"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            {/* featured story */}
            <article
              key={s.id} id="story-panel" role="tabpanel" aria-labelledby={`story-tab-${s.id}`}
              className="order-2 lg:order-1 relative rounded-[2rem] border border-white/10 bg-[#0b1020]/85 backdrop-blur-sm shadow-2xl shadow-black/40 p-8 md:p-12 overflow-hidden animate-slide-in"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(252,211,77,0.10),transparent_45%),radial-gradient(circle_at_0%_100%,rgba(34,211,238,0.08),transparent_50%)]" aria-hidden="true" />
              <span className="absolute -top-6 left-6 font-serif text-[11rem] leading-none text-amber-300/15 select-none" aria-hidden="true">“</span>

              {/* outcome stamp */}
              <span className="absolute top-7 right-7 md:top-9 md:right-10 -rotate-6 rounded-lg border-2 border-amber-300/80 px-3 py-1 font-mono text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-amber-300 shadow-[0_0_30px_rgba(252,211,77,0.15)]">
                {STAMP[s.outcome.kind]}
              </span>

              <figure className="relative">
                <blockquote className="font-serif text-2xl md:text-[2rem] leading-[1.35] text-white/85 pt-10 md:pt-6 md:pr-24">
                  <Quote s={s} />
                </blockquote>

                <figcaption className="mt-8 flex items-center gap-4">
                  <Avatar s={s} i={active} size={56} />
                  <div className="min-w-0">
                    <p className="font-semibold text-white text-lg flex items-center gap-2">
                      {s.name}
                      {s.linkedin && (
                        <a href={s.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} on LinkedIn`}
                          className="inline-flex items-center justify-center w-6 h-6 rounded bg-white/10 text-[11px] font-bold text-white/80 hover:bg-[#0a66c2] hover:text-white transition-colors">in</a>
                      )}
                    </p>
                    <p className="text-white/55 text-sm">{[outcomeLine(s.outcome), s.location].filter(Boolean).join(' · ')}</p>
                  </div>
                </figcaption>
              </figure>

              {/* journey: before → trained → now */}
              <ol className="relative mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4" aria-label="Their journey">
                <div className="hidden sm:block absolute top-[2.65rem] left-[6px] right-[calc(33.333%-6px)] h-px bg-white/10" aria-hidden="true">
                  <div className="h-px bg-gradient-to-r from-cyan-300 to-amber-300 animate-pillar-progress" style={{ animationDuration: '1.4s' }} />
                </div>
                {[
                  { label: 'Before', value: s.before, tone: 'bg-white/40' },
                  { label: 'Trained', value: course?.title ?? s.courseId, href: course ? courseHref(course.id) : undefined, sub: [course?.duration, s.cohort].filter(Boolean).join(' · '), tone: 'bg-cyan-300' },
                  { label: 'Now', value: s.outcome.role, sub: 'company' in s.outcome ? s.outcome.company : undefined, tone: 'bg-amber-300 shadow-[0_0_14px_rgba(252,211,77,0.8)]' },
                ].map((step) => (
                  <li key={step.label} className="relative">
                    <span className={`block w-3 h-3 rounded-full ${step.tone} mb-3 relative z-10`} aria-hidden="true" />
                    <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-white/40 mb-1">{step.label}</span>
                    {step.href ? (
                      <a href={step.href} className="block font-semibold text-cyan-200 hover:text-amber-200 transition-colors leading-snug">{step.value} →</a>
                    ) : (
                      <span className={`block font-semibold leading-snug ${step.label === 'Now' ? 'text-amber-200' : 'text-white/85'}`}>{step.value}</span>
                    )}
                    {step.sub && <span className="block text-sm text-white/45 mt-0.5">{step.sub}</span>}
                  </li>
                ))}
              </ol>
            </article>

            {/* story selector */}
            <div role="tablist" aria-label="Learner stories" aria-orientation="vertical" onKeyDown={onKey}
              className="order-1 lg:order-2 flex lg:flex-col gap-3 overflow-x-auto no-scrollbar -mx-6 px-6 lg:mx-0 lg:px-0 snap-x">
              {stories.map((x, i) => {
                const on = i === active
                return (
                  <button
                    key={x.id} ref={(el) => { tabs.current[i] = el }}
                    id={`story-tab-${x.id}`} type="button" role="tab" aria-selected={on} aria-controls="story-panel" tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    className={`group relative snap-start shrink-0 w-[260px] lg:w-full text-left rounded-2xl border p-4 flex items-center gap-4 overflow-hidden transition-all duration-300 ${
                      on ? 'border-amber-300/50 bg-white/[0.07]' : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20'
                    }`}
                  >
                    <span className={`transition-all duration-300 ${on ? '' : 'grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100'}`}>
                      <Avatar s={x} i={i} size={44} />
                    </span>
                    <span className="min-w-0">
                      <span className={`block font-semibold truncate ${on ? 'text-white' : 'text-white/70'}`}>{x.name}</span>
                      <span className="block text-sm truncate">
                        <span className="text-white/40">{x.before} </span>
                        <span className={on ? 'text-amber-300' : 'text-white/50'}>→ {x.outcome.role}</span>
                      </span>
                    </span>
                    {/* time until the next story */}
                    <span className="absolute left-0 bottom-0 h-0.5 w-full" aria-hidden="true">
                      {on && (
                        <span key={`${active}-${paused}-${visible}`}
                          className={`block h-0.5 bg-gradient-to-r from-cyan-300 to-amber-300 ${paused || !visible ? 'w-full opacity-40' : 'animate-pillar-progress'}`}
                          style={{ animationDuration: `${CYCLE_MS}ms` }} />
                      )}
                    </span>
                  </button>
                )
              })}

              <div className="hidden lg:block mt-auto pt-6">
                <p className="font-serif text-2xl text-white leading-snug mb-4">Your story could be next.</p>
                <Link href="/academy#programs"
                  className="block text-center bg-amber-300 text-slate-900 px-6 py-3.5 rounded-full font-bold hover:bg-amber-200 transition-all duration-300 hover:shadow-xl hover:shadow-amber-300/20">
                  Find your job-ready program →
                </Link>
                <Link href="/academy" className="block text-center mt-3 text-sm font-semibold text-white/60 hover:text-white transition-colors">
                  or browse all {COURSE_COUNT} courses
                </Link>
              </div>
            </div>
          </div>

          {/* CTA on small screens */}
          <div className="lg:hidden mt-10 flex flex-col sm:flex-row items-center gap-4">
            <p className="font-serif text-2xl text-white">Your story could be next.</p>
            <Link href="/academy#programs"
              className="sm:ml-auto bg-amber-300 text-slate-900 px-6 py-3.5 rounded-full font-bold hover:bg-amber-200 transition-colors">
              Find your job-ready program →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
