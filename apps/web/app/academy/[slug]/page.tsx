import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { academy } from '@/data/academy.data'
import { formatLpa, placementsFor, visiblePlacements, type Placement } from '@/data/placements.data'
import {
  allCourses, audienceList, brochure, courseHref, findCourse, levelPromise, levels, nextCourses, workshop,
  WORKSHOP_COURSE_ID, type CourseWithTrack, type Level,
} from '@/data/training.data'
import CourseSubnav from '@/components/academy/CourseSubnav'
import EnquiryForm from '@/components/academy/EnquiryForm'
import MobileEnquireBar from '@/components/academy/MobileEnquireBar'
import PlacementWall from '@/components/academy/PlacementWall'
import { Check, Eyebrow, Faq, LearnerPhoto, LevelPill, SampleTag, SectionTitle } from '@/components/academy/ui'
import WorkshopDeck from '@/components/training/WorkshopDeck'

export const dynamicParams = false

export function generateStaticParams() {
  return allCourses.map((c) => ({ slug: c.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = findCourse((await params).slug)
  if (!c) return {}
  return {
    title: `${c.title} | uniAiverse Academy`,
    description: `${c.title}: a ${levels[c.level].label.toLowerCase()}-level ${c.track.promise ? '' : 'AI '}course (${c.duration}) for ${c.track.audience.replace(/ · /g, ', ')}. ${c.track.promise ?? levelPromise[c.level]}`,
  }
}

/** "4 h" → "4 hours", "12 wk" → "12 weeks"; other formats as printed. */
function longDuration(d: string) {
  const m = d.match(/^([\d.]+) (h|wk)$/)
  if (!m) return d
  const n = Number(m[1])
  return `${m[1]} ${m[2] === 'h' ? (n === 1 ? 'hour' : 'hours') : 'weeks'}`
}

const fitFor: Record<Level, string> = {
  1: 'You want to use AI well and safely, without writing code.',
  2: 'You want AI in your daily work. Comfortable with tools; code is optional.',
  3: 'You write code, or are ready to, and want to build real AI systems.',
  4: 'You already build software and want agents that hold up in production.',
}

function durationAnswer(c: CourseWithTrack) {
  if (c.track.individual && c.track.promise) return `${c.title} runs for ${longDuration(c.duration)}.`
  if (c.track.individual) return `${c.title} runs for ${longDuration(c.duration)} as a mentored cohort, ending with a capstone and a verified certificate.`
  if (/day/.test(c.duration)) return `${c.title} runs as a ${c.duration.replace('–', '- or ')} workshop, onsite or virtual.`
  return `${c.title} runs for ${longDuration(c.duration)} of contact time. Labs and the assessment are included in those hours.`
}

/** Hero card: a learner who made the move, with their outcome. */
function Spotlight({ p }: { p: Placement }) {
  return (
    <figure className="relative ml-auto w-full max-w-[420px]">
      <div className="relative aspect-[4/4.4] overflow-hidden rounded-[2.5rem] bg-a-sunk shadow-[0_40px_80px_-40px_rgba(23,24,28,0.45)]">
        <Image src={p.photo!} alt="" fill priority sizes="420px" className="object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" aria-hidden="true" />
        {p.sample && <SampleTag className="absolute right-4 top-4" />}
        <figcaption className="absolute inset-x-6 bottom-6 text-white">
          {p.before && <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{p.before}</p>}
          <p className="mt-1 font-display text-3xl leading-tight">{p.role ? `${p.name}, now ${p.role}` : p.name}</p>
        </figcaption>
      </div>
      <div className="animate-rise-in absolute -left-10 top-10 rounded-2xl border border-a-line bg-a-card/95 px-5 py-4 shadow-xl backdrop-blur [animation-delay:300ms]">
        <p className="text-xs font-semibold uppercase tracking-wider text-a-success">Placed</p>
        <p className="mt-0.5 font-display text-2xl text-a-ink">{formatLpa(p.packageLpa)}</p>
        {p.company && <p className="text-sm text-a-muted">{p.company}</p>}
      </div>
    </figure>
  )
}

/** Hero card when no placements can be shown: the course at a glance. */
function CourseTicket({ c }: { c: CourseWithTrack }) {
  return (
    <div className="ml-auto w-full max-w-[400px] rounded-[2rem] bg-a-ink p-8 text-a-paper shadow-2xl">
      <p className="text-4xl" aria-hidden="true">{c.track.icon}</p>
      {c.track.label !== c.title && <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] opacity-60">{c.track.label}</p>}
      <p className="mt-6 font-display text-3xl leading-tight">{c.title}</p>
      <div className="mt-8 flex items-center justify-between border-t border-a-paper/15 pt-6 text-sm">
        <span>{levels[c.level].short} · {levels[c.level].label}</span>
        <span className="opacity-70">{c.duration}</span>
      </div>
    </div>
  )
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = findCourse((await params).slug)
  if (!c) notFound()

  const cohort = !!c.track.individual
  // Software Engineering track: no AI-cohort or corporate-only promises; only what the Academy offers on every course.
  const software = !!c.track.promise
  const placed = placementsFor(c.id, visiblePlacements())
  const trackCourses = allCourses.filter((o) => o.track.id === c.track.id)
  const next = nextCourses(c.id, 3)
  const isWorkshop = c.id === WORKSHOP_COURSE_ID
  const spotlight = placed.find((p) => p.photo)

  const facts = [
    { label: 'Duration', value: longDuration(c.duration) },
    { label: 'Level', value: `${levels[c.level].short} · ${levels[c.level].label}` },
    { label: 'Format', value: cohort && !software ? 'Mentor-led cohort' : 'Onsite Pune or virtual' },
    { label: 'Certificate', value: 'Verified' },
  ]

  const included = software
    ? [
        { icon: '🧑‍💻', title: 'Taught by working engineers', text: 'The same engineers who build products for our clients.' },
        { icon: '📍', title: 'Onsite or online', text: 'In Pune, or virtually.' },
        { icon: '📝', title: 'Assessed against a rubric', text: 'Every course ends with an assessment.' },
        { icon: '🏅', title: 'Verified certificate', text: 'Proof of skill, not just attendance.' },
      ]
    : cohort
    ? [
        { icon: '🛠️', title: 'Capstone project', text: 'A real system you design, build and demo, reviewed by mentors.' },
        { icon: '🔍', title: 'Readiness audits', text: 'Your work audited against a rubric, so you know exactly where you stand.' },
        { icon: '🧑‍🏫', title: 'Mentorship', text: 'Engineers who build AI products for clients, reviewing your work as you go.' },
        { icon: '🎤', title: 'Interview preparation', text: 'Walk through your capstone the way interviewers will ask about it.' },
        { icon: '🏅', title: 'Verified certificate', text: 'Proof of skill that links to an assessment, not just attendance.' },
        { icon: '💻', title: 'Runnable demos', text: 'Code and demos you keep and build on after the cohort.' },
      ]
    : [
        ...brochure.kit.map((k) => ({ icon: k.icon, title: k.text, text: '' })),
        { icon: '🎯', title: 'Customised to you', text: 'Your documents, workflows and sector go into the labs before day one.' },
        { icon: '🏅', title: 'Verified certificate', text: 'Every learner is assessed against a rubric.' },
        { icon: '📦', title: 'Materials stay', text: 'Slides, guides and demos stay usable after delivery.' },
      ]

  const faq = [
    { q: `How long is ${c.title}?`, a: durationAnswer(c) },
    ...academy.faq.filter((f) => (software ? !/tailor|API keys|guarantee/.test(f.q) : cohort ? !/tailor|API keys/.test(f.q) : !/guarantee/.test(f.q))),
  ]

  const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'who', label: 'Who it’s for' },
    { id: 'included', label: 'What’s included' },
    { id: 'syllabus', label: isWorkshop ? 'Deck preview' : 'Syllabus' },
    ...(placed.length ? [{ id: 'placements', label: 'Placements' }] : []),
    { id: 'faq', label: 'FAQ' },
  ]

  return (
    <main className="pb-20 md:pb-0">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-14 md:pt-36 md:pb-20">
        <div className="pointer-events-none absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full bg-a-brand-soft blur-3xl opacity-70" aria-hidden="true" />
        <div className="container relative mx-auto px-6">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-a-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/academy" className="hover:text-a-ink">Academy</Link></li>
              <li aria-hidden="true">/</li>
              {c.track.label !== c.title && (
                <>
                  <li><Link href="/academy#courses" className="hover:text-a-ink">{c.track.label}</Link></li>
                  <li aria-hidden="true">/</li>
                </>
              )}
              <li aria-current="page" className="text-a-ink">{c.title}</li>
            </ol>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div className="max-w-3xl animate-rise-in">
            <Eyebrow className="mb-6"><span aria-hidden="true">{c.track.icon}</span> {c.track.label}</Eyebrow>
            <h1 className="font-display text-5xl leading-[1.04] tracking-tight text-a-ink md:text-7xl text-balance">{c.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-a-muted md:text-xl">
              {c.detail && <span className="font-medium text-a-ink">{c.detail}. </span>}
              {c.track.promise ?? levelPromise[c.level]}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#enquire" className="rounded-full bg-a-ink px-7 py-4 text-center font-semibold text-a-paper transition hover:bg-a-brand hover:text-a-on-brand">
                Get the syllabus & fees
              </a>
              <a href="#overview" className="rounded-full border border-a-line bg-a-card px-7 py-4 text-center font-semibold text-a-ink transition hover:border-a-ink/30">
                See what you’ll learn
              </a>
            </div>
          </div>
          <div className="hidden lg:block">{spotlight ? <Spotlight p={spotlight} /> : <CourseTicket c={c} />}</div>
          </div>

          <dl className="mt-12 grid grid-cols-2 overflow-hidden rounded-3xl border border-a-line bg-a-line gap-px md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-a-card px-6 py-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-a-muted">{f.label}</dt>
                <dd className="mt-1.5 text-lg font-semibold text-a-ink">{f.value}</dd>
              </div>
            ))}
          </dl>

          {placed.length >= 3 && (
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2">
                {placed.slice(0, 4).map((p) => (
                  <span key={p.id} className="relative h-10 w-10 overflow-hidden rounded-full ring-[3px] ring-a-paper">
                    <LearnerPhoto p={p} sizes="40px" small />
                  </span>
                ))}
              </div>
              <p className="text-sm text-a-muted">
                {placed[0].role
                  ? <>Learners from our courses now work as <span className="font-semibold text-a-ink">{placed[0].role}s</span> and more.</>
                  : <>Our learners have been placed with packages up to <span className="font-semibold text-a-ink">{formatLpa(Math.max(...placed.map((p) => p.packageLpa)))}</span>.</>}{' '}
                <a href="#placements" className="font-semibold text-a-brand hover:underline underline-offset-4">Meet them</a>
              </p>
            </div>
          )}
        </div>
      </section>

      <CourseSubnav items={sections} title={c.title} />

      {/* ── Body + sticky enquiry ────────────────────────────────────────── */}
      <div className="container mx-auto px-6">
        <div className="grid gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16 md:py-24">
          <div className="space-y-24 md:space-y-28">
            {/* Overview */}
            <section id="overview" className="scroll-mt-40">
              <SectionTitle eyebrow="Overview" title="Where this course takes you" />
              <p className="mt-6 text-lg leading-relaxed text-a-muted">
                <span className="text-a-ink">{c.title}</span> is a {levels[c.level].label.toLowerCase()}-level course
                {cohort && !c.track.promise ? ' and our career track for individuals' : ` in the ${c.track.label} track`}. {c.track.promise ?? levelPromise[c.level]}
              </p>

              <ol className="mt-10 grid grid-cols-4 gap-2" aria-label="Course level">
                {([1, 2, 3, 4] as Level[]).map((l) => {
                  const here = l === c.level
                  return (
                    <li key={l} aria-current={here ? 'step' : undefined}
                      className={`rounded-2xl border p-4 transition ${here ? 'border-a-ink bg-a-ink text-a-paper' : l < c.level ? 'border-a-line bg-a-card text-a-ink' : 'border-dashed border-a-line text-a-muted'}`}>
                      <span className="block text-xs font-bold opacity-70">{levels[l].short}</span>
                      <span className="mt-1 block text-sm font-semibold">{levels[l].label}</span>
                      {here && <span className="mt-2 hidden text-xs opacity-75 sm:block">You are here</span>}
                    </li>
                  )
                })}
              </ol>

              {trackCourses.length > 1 && (
                <div className="mt-10">
                  <p className="mb-4 text-sm font-semibold text-a-ink">The {c.track.label} track</p>
                  <ol className="relative space-y-2 border-l border-a-line pl-6">
                    {trackCourses.map((o) => {
                      const here = o.id === c.id
                      return (
                        <li key={o.id} className="relative">
                          <span className={`absolute -left-[1.92rem] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ring-a-paper ${here ? 'bg-a-brand' : 'bg-a-line'}`} aria-hidden="true" />
                          {here ? (
                            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-a-brand/40 bg-a-brand-soft px-5 py-4" aria-current="page">
                              <span className="font-semibold text-a-ink">{o.title} <span className="ml-1 text-xs font-medium text-a-brand">This course</span></span>
                              <span className="flex items-center gap-3"><LevelPill level={o.level} /><span className="text-sm text-a-muted">{o.duration}</span></span>
                            </div>
                          ) : (
                            <Link href={courseHref(o.id)} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-a-line bg-a-card px-5 py-4 transition hover:border-a-ink/25">
                              <span className="font-medium text-a-ink">{o.title}</span>
                              <span className="flex items-center gap-3"><LevelPill level={o.level} /><span className="text-sm text-a-muted">{o.duration}</span></span>
                            </Link>
                          )}
                        </li>
                      )
                    })}
                  </ol>
                </div>
              )}
            </section>

            {/* Who it's for */}
            <section id="who" className="scroll-mt-40">
              <SectionTitle eyebrow="Who it’s for" title="Built for people like you" />
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-a-line bg-a-card p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-a-muted">Made for</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {(cohort ? ['Students', 'Freshers', 'Career switchers', 'Working professionals'] : audienceList(c.track)).map((a) => (
                      <li key={a} className="rounded-full bg-a-sunk px-3.5 py-1.5 text-sm font-medium text-a-ink">{a}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-3xl border border-a-line bg-a-card p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-a-muted">You’ll fit right in if</p>
                  <p className="mt-4 flex items-start gap-3 text-a-ink"><Check className="mt-0.5 text-a-success" />{c.track.fit ?? fitFor[c.level]}</p>
                </div>
              </div>
            </section>

            {/* What's included */}
            <section id="included" className="scroll-mt-40">
              <SectionTitle eyebrow="What’s included" title={cohort ? 'Everything you need to get hired' : 'Every course ships as a complete kit'}
                lead={cohort ? undefined : brochure.aiModes} />
              <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-a-line bg-a-line sm:grid-cols-2 xl:grid-cols-3">
                {included.map((k) => (
                  <li key={k.title} className="bg-a-card p-6">
                    <span className="text-2xl" aria-hidden="true">{k.icon}</span>
                    <p className="mt-3 font-semibold text-a-ink">{k.title}</p>
                    {k.text && <p className="mt-1 text-sm leading-relaxed text-a-muted">{k.text}</p>}
                  </li>
                ))}
              </ul>
            </section>

            {/* Syllabus / deck preview */}
            <section id="syllabus" className="scroll-mt-40">
              {isWorkshop ? (
                <>
                  <SectionTitle eyebrow={`Deck preview · slides 1–5 of ${workshop.totalSlides}`} title="Step through the opening of the workshop" />
                  <div className="mt-10 rounded-[2rem] bg-slate-950 p-4 md:p-6"><WorkshopDeck /></div>
                </>
              ) : (
                <div className="relative overflow-hidden rounded-[2rem] border border-a-line bg-a-card p-8 md:p-12">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-a-accent-soft blur-2xl" aria-hidden="true" />
                  <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
                    <div>
                      <Eyebrow className="mb-4">Syllabus</Eyebrow>
                      <h2 className="font-display text-3xl leading-tight text-a-ink md:text-4xl text-balance">Get the module-by-module syllabus</h2>
                      <p className="mt-4 max-w-xl leading-relaxed text-a-muted">
                        Every module, lab and assessment for {c.title}, with fees and upcoming dates. {cohort ? 'Tell us your background and we will show you the path from here.' : 'For teams, we tailor it to your context first.'}
                      </p>
                    </div>
                    <a href="#enquire" className="inline-flex items-center justify-center gap-2 rounded-full bg-a-ink px-7 py-4 font-semibold text-a-paper transition hover:bg-a-brand hover:text-a-on-brand">
                      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3v10M6 9l4 4 4-4M4 16h12" /></svg>
                      Request the syllabus
                    </a>
                  </div>
                </div>
              )}
            </section>

            {/* How it runs */}
            <section className="scroll-mt-40">
              <SectionTitle eyebrow="How it runs" title="Four steps, no surprises" />
              <ol className="mt-10 grid gap-4 sm:grid-cols-2">
                {brochure.process.map((p, i) => (
                  <li key={p.title} className="rounded-3xl border border-a-line bg-a-card p-6">
                    <span className="font-display text-3xl italic text-a-brand/80">0{i + 1}</span>
                    <p className="mt-3 font-semibold text-a-ink">{p.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-a-muted">{p.description}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Sticky enquiry */}
          <aside id="enquire" className="scroll-mt-32 lg:sticky lg:top-40 lg:self-start">
            <EnquiryForm course={c.title} defaultWho={cohort ? 'me' : 'team'} title="Get the syllabus & fees"
              subtitle={`${longDuration(c.duration)} · ${levels[c.level].short} ${levels[c.level].label} · ${cohort && !software ? 'Mentor-led cohort' : 'Onsite or virtual'}`} />
            <p className="mt-4 text-center text-sm text-a-muted">
              Prefer email? <a href={`mailto:${brochure.email}?subject=${encodeURIComponent(c.title)}`} className="font-semibold text-a-ink hover:text-a-brand">{brochure.email}</a>
            </p>
          </aside>
        </div>
      </div>

      {/* ── Placements ───────────────────────────────────────────────────── */}
      {placed.length > 0 && (
        <section id="placements" className="scroll-mt-32 bg-a-sunk py-24 md:py-28">
          <div className="container mx-auto px-6">
            <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionTitle eyebrow="Placed learners" title={<>They sat where you are. <span className="italic">Look where they are now.</span></>} />
              <p className="text-a-muted lg:text-right">
                Highest package<br />
                <span className="font-display text-4xl text-a-ink">{formatLpa(Math.max(...placed.map((p) => p.packageLpa)))}</span>
              </p>
            </div>
            <PlacementWall placements={placed} initial={5} />
          </div>
        </section>
      )}

      {/* ── Next steps ───────────────────────────────────────────────────── */}
      {next.length > 0 && (
        <section className="py-24 md:py-28">
          <div className="container mx-auto px-6">
            <SectionTitle eyebrow="Keep going" title="Your next step after this course" />
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {next.map((o) => (
                <li key={o.id}>
                  <Link href={courseHref(o.id)} className="group flex h-full flex-col rounded-3xl border border-a-line bg-a-card p-6 transition hover:-translate-y-1 hover:border-a-ink/20">
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-sm text-a-muted"><span aria-hidden="true">{o.track.icon}</span> {o.track.label}</span>
                      <LevelPill level={o.level} />
                    </div>
                    <p className="mt-5 font-display text-2xl leading-tight text-a-ink">{o.title}</p>
                    <p className="mt-auto pt-6 text-sm font-semibold text-a-ink">{o.duration} <span className="ml-1 text-a-brand transition group-hover:ml-2">→</span></p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section id="faq" className="scroll-mt-32 border-t border-a-line py-24 md:py-28">
        <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionTitle eyebrow="FAQ" title="Questions, answered" />
            <a href="#enquire" className="mt-8 inline-flex rounded-full border border-a-line bg-a-card px-6 py-3 font-semibold text-a-ink transition hover:border-a-ink/30">Ask us anything →</a>
          </div>
          <Faq items={faq} />
        </div>
      </section>

      <MobileEnquireBar title={c.title} meta={`${longDuration(c.duration)} · ${levels[c.level].short} ${levels[c.level].label}`} />
    </main>
  )
}
