// Page for one job-ready program (data/programs.data.ts), rendered by app/academy/[slug]/page.tsx.

import Link from 'next/link'
import { formatLpa, visiblePlacements } from '@/data/placements.data'
import { becomeA, jobReadySteps, programFaq, programs, startFrom, type Program } from '@/data/programs.data'
import { brochure } from '@/data/training.data'
import CourseSubnav from './CourseSubnav'
import EnquiryForm from './EnquiryForm'
import MobileEnquireBar from './MobileEnquireBar'
import PlacementWall from './PlacementWall'
import { Check, Eyebrow, Faq, LearnerPhoto, SectionTitle } from './ui'

/** "12 wk" → "12 weeks". */
const weeks = (d: string) => d.replace(/^(\d+) wk$/, '$1 weeks')

/** Placements for a program: its own learners when there are any. */
export function programPlacements(p: Program) {
  const all = visiblePlacements()
  const own = all.filter((x) => x.courseId === p.id || (p.placementProgram && x.program === p.placementProgram))
  return { own, all }
}

export default function ProgramPage({ p }: { p: Program }) {
  const { own, all } = programPlacements(p)
  const shown = own.length ? own : all
  const highest = shown.length ? Math.max(...shown.map((x) => x.packageLpa)) : 0
  const others = [...programs.filter((o) => o.id !== p.id && o.startFrom === p.startFrom), ...programs.filter((o) => o.startFrom !== p.startFrom)].slice(0, 3)
  const duration = p.duration ? weeks(p.duration) : undefined

  const facts = [
    { label: 'Duration', value: duration ?? 'Shared with the syllabus' },
    { label: 'Start from', value: startFrom[p.startFrom].text },
    { label: 'Format', value: 'Live · Pune or online' },
    { label: 'You finish with', value: 'Portfolio + certificate' },
  ]

  const sections = [
    { id: 'build', label: 'What you’ll build' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'job-ready', label: 'Getting hired' },
    { id: 'who', label: 'Who it’s for' },
    ...(shown.length ? [{ id: 'placements', label: 'Placements' }] : []),
    { id: 'faq', label: 'FAQ' },
  ]

  const faq = [
    { q: `How long is ${p.short}?`, a: duration ? `${p.title} runs for ${duration}.` : `The duration depends on the batch and format. Send an enquiry and we will share the syllabus with the schedule.` },
    { q: 'What do I need before I start?', a: `${startFrom[p.startFrom].text}. ${p.fit[0]}` },
    ...programFaq.filter((f) => !/Which program/.test(f.q)),
  ]

  return (
    <main className="pb-20 md:pb-0">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-14 md:pt-36 md:pb-20">
        <div className="pointer-events-none absolute -right-48 -top-48 h-[34rem] w-[34rem] rounded-full bg-a-brand-soft blur-3xl opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[24rem] w-[24rem] rounded-full bg-a-accent-soft blur-3xl opacity-50" aria-hidden="true" />
        <div className="container relative mx-auto px-6">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-a-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/academy" className="hover:text-a-ink">Academy</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/academy#programs" className="hover:text-a-ink">Job-ready programs</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-a-ink">{p.short}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <div className="min-w-0 max-w-3xl animate-rise-in">
              <div className="mb-6 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-a-success-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-a-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />Job-ready program
                </span>
                {p.flagship && <span className="rounded-full bg-a-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-a-accent">{p.flagship.split(' · ')[0]}</span>}
                <span className="rounded-full border border-a-line bg-a-card px-3 py-1 text-xs font-semibold text-a-muted">{startFrom[p.startFrom].label}</span>
              </div>
              <h1 className="font-display text-5xl leading-[1.04] tracking-tight text-a-ink md:text-7xl text-balance">{p.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-a-muted md:text-xl">{p.promise}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#enquire" className="rounded-full bg-a-ink px-7 py-4 text-center font-semibold text-a-paper transition hover:bg-a-brand hover:text-a-on-brand">
                  Get the syllabus & fees
                </a>
                <a href="#curriculum" className="rounded-full border border-a-line bg-a-card px-7 py-4 text-center font-semibold text-a-ink transition hover:border-a-ink/30">
                  See the curriculum
                </a>
              </div>
            </div>

            {/* Outcome ticket */}
            <div className="ml-auto w-full max-w-[420px] rounded-[2rem] bg-a-ink p-8 text-a-paper shadow-2xl">
              <p className="text-4xl" aria-hidden="true">{p.icon}</p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] opacity-60">At the end you’re ready to work as</p>
              <p className="mt-2 font-display text-3xl leading-tight">{p.role}</p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] opacity-60">Roles you can apply for</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.roles.map((r) => <li key={r} className="rounded-full bg-a-paper/10 px-3 py-1.5 text-sm">{r}</li>)}
              </ul>
              {own.length > 0 && (
                <p className="mt-8 border-t border-a-paper/15 pt-6 text-sm opacity-80">
                  <span className="font-semibold text-a-paper opacity-100">{own.length} learners placed</span> from this program, up to {formatLpa(highest)}
                </p>
              )}
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-a-line bg-a-line md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-a-card px-6 py-5">
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-a-muted">{f.label}</dt>
                <dd className="mt-1.5 text-lg font-semibold text-a-ink">{f.value}</dd>
              </div>
            ))}
          </dl>

          {shown.length >= 3 && (
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2">
                {shown.slice(0, 5).map((x) => (
                  <span key={x.id} className="relative h-10 w-10 overflow-hidden rounded-full ring-[3px] ring-a-paper">
                    <LearnerPhoto p={x} sizes="40px" small />
                  </span>
                ))}
              </div>
              <p className="text-sm text-a-muted">
                {own.length ? 'Learners from this program' : 'Our learners'} have been placed with packages up to{' '}
                <span className="font-semibold text-a-ink">{formatLpa(highest)}</span>.{' '}
                <a href="#placements" className="font-semibold text-a-brand underline-offset-4 hover:underline">Meet them</a>
              </p>
            </div>
          )}
        </div>
      </section>

      <CourseSubnav items={sections} title={p.short} />

      {/* ── Body + sticky enquiry ────────────────────────────────────────── */}
      <div className="container mx-auto px-6">
        <div className="grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
          <div className="min-w-0 space-y-24 md:space-y-28">
            {/* What you'll build */}
            <section id="build" className="scroll-mt-40">
              <SectionTitle eyebrow="What you’ll build" title="A portfolio that does the talking"
                lead="Recruiters hire what they can see. You leave with projects you deployed yourself and can walk through in an interview." />
              <ol className="mt-10 grid gap-4 md:grid-cols-3">
                {p.projects.map((x, i) => (
                  <li key={x.title} className={`flex flex-col rounded-3xl p-6 ${i === p.projects.length - 1 ? 'bg-a-ink text-a-paper' : 'border border-a-line bg-a-card'}`}>
                    <span className={`font-display text-3xl italic ${i === p.projects.length - 1 ? 'text-a-paper/70' : 'text-a-brand/80'}`}>0{i + 1}</span>
                    <p className={`mt-4 font-semibold ${i === p.projects.length - 1 ? '' : 'text-a-ink'}`}>{x.title}</p>
                    <p className={`mt-2 text-sm leading-relaxed ${i === p.projects.length - 1 ? 'opacity-75' : 'text-a-muted'}`}>{x.text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Curriculum */}
            <section id="curriculum" className="scroll-mt-40">
              <SectionTitle eyebrow="Curriculum" title="Module by module" lead="Every module ends in something you build. The full syllabus, with labs and assessments, comes with the fees." />
              <ol className="mt-10 divide-y divide-a-line overflow-hidden rounded-3xl border border-a-line bg-a-card">
                {p.modules.map((m, i) => (
                  <li key={m.title}>
                    <details className="group" open={i === 0}>
                      <summary className="flex cursor-pointer list-none items-center gap-5 px-6 py-5 transition hover:bg-a-sunk/60">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-a-brand-soft font-semibold text-a-brand">{i + 1}</span>
                        <span className="flex-1 text-lg font-semibold text-a-ink">{m.title}</span>
                        <span className="faq-chevron flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-a-line text-a-muted transition-transform duration-300" aria-hidden="true">
                          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 4v12M4 10h12" /></svg>
                        </span>
                      </summary>
                      <ul className="space-y-2 px-6 pb-6 pl-[5.25rem]">
                        {m.points.map((pt) => <li key={pt} className="flex items-start gap-3 text-a-muted"><Check className="mt-0.5 text-a-success" />{pt}</li>)}
                      </ul>
                    </details>
                  </li>
                ))}
              </ol>
              <div className="mt-8">
                <p className="mb-3 text-sm font-semibold text-a-ink">Tools and skills you’ll use</p>
                <ul className="flex flex-wrap gap-2">
                  {p.skills.map((s) => <li key={s} className="rounded-full border border-a-line bg-a-card px-3.5 py-1.5 text-sm font-medium text-a-ink">{s}</li>)}
                </ul>
              </div>
            </section>

            {/* Getting hired */}
            <section id="job-ready" className="scroll-mt-40">
              <SectionTitle eyebrow="Getting hired" title="From first class to job ready" />
              <ol className="relative mt-10 space-y-4 border-l border-a-line pl-8">
                {jobReadySteps.map((s, i) => (
                  <li key={s.title} className="relative rounded-3xl border border-a-line bg-a-card p-6">
                    <span className="absolute -left-[2.85rem] top-6 flex h-8 w-8 items-center justify-center rounded-full bg-a-ink text-sm font-bold text-a-paper ring-4 ring-a-paper">{i + 1}</span>
                    <p className="font-semibold text-a-ink">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-a-muted">{s.text}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Who it's for */}
            <section id="who" className="scroll-mt-40">
              <SectionTitle eyebrow="Who it’s for" title="Is this program for you?" />
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-a-line bg-a-card p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-a-muted">You’ll fit right in if</p>
                  <ul className="mt-4 space-y-3">
                    {p.fit.map((f) => <li key={f} className="flex items-start gap-3 text-a-ink"><Check className="mt-0.5 text-a-success" />{f}</li>)}
                  </ul>
                </div>
                <div className="rounded-3xl border border-a-line bg-a-card p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-a-muted">Before you start</p>
                  <p className="mt-4 font-semibold text-a-ink">{startFrom[p.startFrom].label}</p>
                  <p className="mt-1 text-a-muted">{startFrom[p.startFrom].text}.</p>
                </div>
              </div>
            </section>
          </div>

          {/* Sticky enquiry */}
          <aside id="enquire" className="scroll-mt-32 lg:sticky lg:top-40 lg:self-start">
            <EnquiryForm course={p.title} defaultWho="me" title="Get the syllabus & fees"
              subtitle={[duration, startFrom[p.startFrom].label, 'Pune or online'].filter(Boolean).join(' · ')} />
            <p className="mt-4 text-center text-sm text-a-muted">
              Prefer email? <a href={`mailto:${brochure.email}?subject=${encodeURIComponent(p.title)}`} className="font-semibold text-a-ink hover:text-a-brand">{brochure.email}</a>
            </p>
          </aside>
        </div>
      </div>

      {/* ── Placements ───────────────────────────────────────────────────── */}
      {shown.length > 0 && (
        <section id="placements" className="scroll-mt-32 bg-a-sunk py-24 md:py-28">
          <div className="container mx-auto px-6">
            <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionTitle eyebrow={own.length ? 'Placed from this program' : 'Placed through the Academy'}
                title={<>They sat where you are. <span className="italic">Look where they are now.</span></>} />
              <p className="text-a-muted lg:text-right">
                Highest package<br />
                <span className="font-display text-4xl text-a-ink">{formatLpa(highest)}</span>
              </p>
            </div>
            <PlacementWall placements={shown} initial={5} />
          </div>
        </section>
      )}

      {/* ── Other programs ───────────────────────────────────────────────── */}
      <section className="py-24 md:py-28">
        <div className="container mx-auto px-6">
          <SectionTitle eyebrow="Other programs" title="Pair it, or pick another path" />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.id}>
                <Link href={`/academy/${o.id}`} className="group flex h-full flex-col rounded-3xl border border-a-line bg-a-card p-6 transition hover:-translate-y-1 hover:border-a-ink/20">
                  <span className="text-3xl" aria-hidden="true">{o.icon}</span>
                  <p className="mt-4 font-display text-2xl leading-tight text-a-ink">{o.title}</p>
                  <p className="mt-2 text-sm text-a-muted">{becomeA(o.role)}</p>
                  <p className="mt-auto pt-6 text-sm font-semibold text-a-ink">View program <span className="ml-1 text-a-brand transition-all group-hover:ml-2">→</span></p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section id="faq" className="scroll-mt-32 border-t border-a-line py-24 md:py-28">
        <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Eyebrow className="mb-4">FAQ</Eyebrow>
            <h2 className="font-display text-4xl leading-[1.08] tracking-tight text-a-ink md:text-5xl">Questions, answered</h2>
            <a href="#enquire" className="mt-8 inline-flex rounded-full border border-a-line bg-a-card px-6 py-3 font-semibold text-a-ink transition hover:border-a-ink/30">Ask us anything →</a>
          </div>
          <Faq items={faq} />
        </div>
      </section>

      <MobileEnquireBar title={p.short} meta={[duration, `Job-ready ${p.role}`].filter(Boolean).join(' · ')} />
    </main>
  )
}
