import type { Metadata } from 'next'
import Link from 'next/link'
import { academy } from '@/data/academy.data'
import { formatLpa, placementStats, visiblePlacements, type Placement } from '@/data/placements.data'
import { becomeA, comparison, jobReadySteps, programFaq, programs, startFrom, startingPoints, type Program } from '@/data/programs.data'
import { allCourses, brochure } from '@/data/training.data'
import EnquiryForm from '@/components/academy/EnquiryForm'
import PlacementWall from '@/components/academy/PlacementWall'
import { Check, Eyebrow, Faq, LearnerPhoto, SectionTitle } from '@/components/academy/ui'
import { Reveal } from '@/components/Motion'

export const metadata: Metadata = {
  title: 'Academy: job-ready programs in Full Stack, AI, FDE, DSA & Backend | uniAiverse',
  description:
    'Job-ready programs taught by working engineers: Full Stack + AI Engineering, Forward Deployed Engineer, GenAI and Agentic AI Engineering, Backend from First Principles, MERN / MEAN & Next.js and DSA. Real projects, mentor code reviews and mock interviews. Pune or online.',
}

const programHref = (id: string) => `/academy/${id}`
const byId = (id: string) => programs.find((p) => p.id === id)!

function AvatarStack({ people }: { people: Placement[] }) {
  return (
    <div className="flex -space-x-2">
      {people.map((p) => (
        <span key={p.id} className="relative h-11 w-11 overflow-hidden rounded-full ring-[3px] ring-a-paper">
          <LearnerPhoto p={p} sizes="44px" small />
        </span>
      ))}
    </div>
  )
}

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-4 w-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 10h10M11 6l4 4-4 4" />
    </svg>
  )
}

/** Hero right side: every program as the job it leads to. */
function RolePicker() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] rounded-[2.25rem] bg-a-ink p-3 text-a-paper shadow-[0_40px_80px_-40px_rgba(23,24,28,0.6)]">
      <p className="px-5 pb-3 pt-5 text-xs font-semibold uppercase tracking-[0.2em] opacity-60">Pick the job you want</p>
      <ul>
        {programs.map((p) => (
          <li key={p.id}>
            <Link href={programHref(p.id)} className="group flex items-center gap-4 rounded-2xl px-5 py-3.5 transition hover:bg-a-paper/10">
              <span className="text-xl" aria-hidden="true">{p.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold">{p.role}</span>
                <span className="block truncate text-sm opacity-60">{[p.short !== p.role && p.short, p.duration?.replace(' wk', ' weeks'), startFrom[p.startFrom].label].filter(Boolean).join(' · ')}</span>
              </span>
              {p.flagship && <span className="hidden rounded-full bg-a-accent px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-a-ink sm:inline">{p.flagship.split(' · ')[0]}</span>}
              <Arrow className="opacity-50 transition group-hover:translate-x-1 group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Large card for a flagship program. */
function FlagshipCard({ p, placed }: { p: Program; placed: Placement[] }) {
  return (
    <Link href={programHref(p.id)}
      className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-a-ink p-8 text-a-paper transition duration-300 hover:-translate-y-1 hover:shadow-[0_40px_80px_-40px_rgba(23,24,28,0.6)] md:p-10">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-a-brand/30 blur-3xl" aria-hidden="true" />
      <div className="relative flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-a-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-a-ink">{p.flagship}</span>
        <span className="rounded-full border border-a-paper/20 px-3 py-1 text-xs font-semibold opacity-80">{startFrom[p.startFrom].label}</span>
      </div>
      <p className="relative mt-8 text-4xl" aria-hidden="true">{p.icon}</p>
      <h3 className="relative mt-4 font-display text-3xl leading-tight md:text-4xl">{p.title}</h3>
      <p className="relative mt-2 font-semibold text-a-accent">{becomeA(p.role)}</p>
      <p className="relative mt-4 leading-relaxed opacity-75">{p.promise}</p>
      <ul className="relative mt-6 space-y-2.5">
        {p.projects.map((x) => (
          <li key={x.title} className="flex items-start gap-3 text-sm"><Check className="mt-0.5 opacity-80" /><span><span className="font-semibold">Build:</span> {x.title}</span></li>
        ))}
      </ul>
      <div className="relative mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
        {placed.length > 0
          ? <p className="text-sm opacity-80"><span className="font-semibold opacity-100">{placed.length} placed</span> · up to {formatLpa(Math.max(...placed.map((x) => x.packageLpa)))}</p>
          : <p className="text-sm opacity-70">{p.duration ? p.duration.replace(' wk', ' weeks') + ' · ' : ''}Live · Pune or online</p>}
        <span className="inline-flex items-center gap-2 rounded-full bg-a-paper px-5 py-2.5 text-sm font-semibold text-a-ink">
          View program <Arrow className="transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

/** Standard program card. */
function ProgramCard({ p }: { p: Program }) {
  return (
    <Link href={programHref(p.id)}
      className="group flex h-full flex-col rounded-[1.75rem] border border-a-line bg-a-card p-7 transition duration-300 hover:-translate-y-1 hover:border-a-ink/20 hover:shadow-[0_30px_60px_-34px_rgba(23,24,28,0.4)]">
      <div className="flex items-start justify-between gap-3">
        <span className="text-3xl" aria-hidden="true">{p.icon}</span>
        <span className="rounded-full bg-a-success-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-a-success">Job ready</span>
      </div>
      <h3 className="mt-5 font-display text-2xl leading-tight text-a-ink text-balance">{p.title}</h3>
      <p className="mt-1.5 text-sm font-semibold text-a-brand">{becomeA(p.role)}</p>
      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-a-muted">{p.promise}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {p.skills.slice(0, 5).map((s) => <li key={s} className="rounded-full bg-a-sunk px-2.5 py-1 text-xs font-medium text-a-ink">{s}</li>)}
      </ul>
      <div className="mt-auto pt-6">
        <div className="flex items-center justify-between gap-3 border-t border-a-line pt-5">
          <span className="text-sm text-a-muted">{[p.duration?.replace(' wk', ' weeks'), startFrom[p.startFrom].label].filter(Boolean).join(' · ')}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-a-line text-a-ink transition group-hover:border-a-ink group-hover:bg-a-ink group-hover:text-a-paper">
            <Arrow />
          </span>
        </div>
      </div>
    </Link>
  )
}

export default function AcademyPage() {
  const placed = visiblePlacements()
  const stats = placementStats(placed)
  const flagships = programs.filter((p) => p.flagship)
  const rest = programs.filter((p) => !p.flagship)
  const placedFor = (p: Program) => placed.filter((x) => x.courseId === p.id || (p.placementProgram && x.program === p.placementProgram))

  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-a-brand-soft blur-3xl opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-a-accent-soft blur-3xl opacity-60" aria-hidden="true" />
        <div className="container relative mx-auto px-6">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="min-w-0 animate-rise-in">
              <Eyebrow className="mb-7">{academy.hero.kicker}</Eyebrow>
              <h1 className="font-display text-[3rem] leading-[1.02] tracking-tight text-a-ink sm:text-6xl xl:text-7xl text-balance">
                {academy.hero.title[0]}{' '}
                <span className="italic text-a-brand">{academy.hero.title[1]}</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-a-muted md:text-xl">{academy.hero.lead}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#programs" className="rounded-full bg-a-ink px-7 py-4 text-center font-semibold text-a-paper transition hover:bg-a-brand hover:text-a-on-brand">
                  Find your program
                </a>
                <a href="#enquire" className="rounded-full border border-a-line bg-a-card px-7 py-4 text-center font-semibold text-a-ink transition hover:border-a-ink/30">
                  Talk to a mentor
                </a>
              </div>

              {placed.length >= 3 && (
                <div className="mt-10 flex items-center gap-4">
                  <AvatarStack people={placed.slice(0, 5)} />
                  <p className="text-sm leading-snug text-a-muted">
                    <span className="font-semibold text-a-ink">{stats.placed} learners placed</span>,<br className="hidden sm:block" />{' '}
                    with packages up to <span className="font-semibold text-a-ink">{formatLpa(stats.highest)}</span>.{' '}
                    <a href="#placements" className="font-semibold text-a-brand underline-offset-4 hover:underline">Meet them</a>
                  </p>
                </div>
              )}
            </div>

            <RolePicker />
          </div>
        </div>
      </section>

      {/* ── Proof strip ──────────────────────────────────────────────────── */}
      <section aria-label="At a glance" className="border-y border-a-line bg-a-card">
        <dl className="container mx-auto grid grid-cols-2 divide-a-line px-6 md:grid-cols-4 md:divide-x">
          {[
            ...(placed.length ? [[String(stats.placed), 'learners placed'], [formatLpa(stats.highest), 'highest package']] : []),
            [String(programs.length), 'job-ready programs'],
            ['Live', 'onsite in Pune or online'],
            ...(placed.length ? [] : [['1:1', 'mentor code reviews']]),
          ].slice(0, 4).map(([v, l]) => (
            <div key={l} className="py-7 md:px-8">
              <dt className="sr-only">{l}</dt>
              <dd className="font-display text-3xl text-a-ink md:text-4xl">{v}</dd>
              <dd className="mt-1 text-sm text-a-muted">{l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── Programs ─────────────────────────────────────────────────────── */}
      <section id="programs" className="scroll-mt-24 py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle eyebrow="Job-ready programs" title={<>Pick the job. <span className="italic">We’ll get you ready for it.</span></>}
              lead="Every program ends the same way: deployed projects, reviewed code, mock interviews and a portfolio you can show." />
            <a href="#choose" className="shrink-0 font-semibold text-a-brand underline-offset-4 hover:underline">Not sure which one? →</a>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {flagships.map((p, i) => (
              <Reveal key={p.id} delay={i * 80} className="h-full"><FlagshipCard p={p} placed={placedFor(p)} /></Reveal>
            ))}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 80} className="h-full">
                <ProgramCard p={p} />
              </Reveal>
            ))}
            <Reveal delay={(rest.length % 3) * 80} className="h-full">
              <a href="#enquire" className="group flex h-full flex-col justify-between rounded-[1.75rem] border border-dashed border-a-ink/25 bg-a-brand-soft/40 p-7 transition hover:border-a-ink/50">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-a-accent">Not sure yet?</p>
                  <h3 className="mt-4 font-display text-2xl leading-tight text-a-ink">Tell us where you are. A mentor will suggest the right program.</h3>
                  <p className="mt-3 text-sm leading-relaxed text-a-muted">Free, one reply, no spam. You get the syllabus, fees and the next batch date.</p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-a-ink px-5 py-2.5 text-sm font-semibold text-a-paper transition group-hover:bg-a-brand group-hover:text-a-on-brand">
                  Talk to a mentor <Arrow className="transition group-hover:translate-x-1" />
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Where are you starting from ──────────────────────────────────── */}
      <section id="choose" className="scroll-mt-24 bg-a-sunk py-24 md:py-32">
        <div className="container mx-auto px-6">
          <SectionTitle center eyebrow="Find your fit" title="Where are you starting from?" />
          <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
            {startingPoints.map((s, i) => (
              <Reveal key={s.id} delay={i * 80} className="h-full">
                <div className="flex h-full flex-col rounded-[2rem] border border-a-line bg-a-card p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-a-accent">{startFrom[s.id].label}</p>
                  <h3 className="mt-3 font-display text-2xl leading-tight text-a-ink">{s.title}</h3>
                  <p className="mt-2 text-a-muted">{s.text}</p>
                  <ul className="mt-6 space-y-2">
                    {s.picks.map((id, n) => {
                      const p = byId(id)
                      return (
                        <li key={id}>
                          <Link href={programHref(id)} className="group flex items-center justify-between gap-3 rounded-2xl border border-a-line px-4 py-3 transition hover:border-a-ink/30 hover:bg-a-sunk/60">
                            <span className="font-semibold text-a-ink"><span aria-hidden="true">{p.icon}</span> {p.short}</span>
                            <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-semibold text-a-muted">{n === 0 && 'Start here'}<Arrow className="text-a-ink transition group-hover:translate-x-1" /></span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── The path to a job ────────────────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <SectionTitle eyebrow="How you get hired" title="Five steps from first class to offer letter" />
          <ol className="mt-14 grid gap-4 md:grid-cols-5">
            {jobReadySteps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 90} className="h-full">
                  <div className="h-full rounded-3xl border border-a-line bg-a-card p-6">
                    <span className="font-display text-5xl italic text-a-brand/80">0{i + 1}</span>
                    <h3 className="mt-5 text-lg font-semibold text-a-ink">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-a-muted">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Placed learners ──────────────────────────────────────────────── */}
      {placed.length > 0 && (
        <section id="placements" className="scroll-mt-24 bg-a-sunk py-24 md:py-32">
          <div className="container mx-auto px-6">
            <div className="mb-14 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <SectionTitle eyebrow="Placed learners" title={<>Real people. <span className="italic">Real offer letters.</span></>}
                lead="They put in the work, built real projects and walked into interviews ready. These are the offers that followed." />
              <dl className="grid grid-cols-2 divide-x divide-a-line rounded-3xl border border-a-line bg-a-card">
                {[[String(stats.placed), 'learners placed'], [formatLpa(stats.highest), 'highest package']].map(([v, l]) => (
                  <div key={l} className="px-6 py-5 md:px-8">
                    <dt className="sr-only">{l}</dt>
                    <dd className="whitespace-nowrap font-display text-2xl text-a-ink md:text-3xl">{v}</dd>
                    <dd className="text-xs text-a-muted md:text-sm">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <PlacementWall placements={placed} />
          </div>
        </section>
      )}

      {/* ── Comparison ───────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <SectionTitle center eyebrow="Why learners choose us" title="Not another course you forget by Monday" />
          <div className="mx-auto mt-14 max-w-5xl divide-y divide-a-line overflow-hidden rounded-[2rem] border border-a-line bg-a-card">
            <div className="hidden grid-cols-[1fr_1.4fr_1.4fr] gap-6 px-6 py-5 md:grid">
              <span />
              <span className="font-display text-lg text-a-ink">{comparison.us}</span>
              <span className="font-display text-lg text-a-muted">{comparison.them}</span>
            </div>
            {comparison.rows.map((r) => (
              <div key={r.topic} className="grid gap-2 px-6 py-5 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-6">
                <span className="text-sm font-semibold text-a-muted">{r.topic}</span>
                <span className="flex items-start gap-3 font-medium text-a-ink"><Check className="mt-0.5 text-a-success" />{r.us}</span>
                <span className="flex items-start gap-3 text-a-muted"><span className="w-5 shrink-0 text-center" aria-hidden="true">—</span>{r.them}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── For teams ────────────────────────────────────────────────────── */}
      <section aria-label="Training for teams" className="pb-24 md:pb-32">
        <div className="container mx-auto px-6">
          <Link href="/academy/teams" className="group flex flex-col gap-6 rounded-[2rem] border border-a-line bg-a-card p-8 transition hover:border-a-ink/25 md:flex-row md:items-center md:justify-between md:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-a-accent">Training a team?</p>
              <p className="mt-2 font-display text-2xl leading-tight text-a-ink md:text-3xl">{allCourses.length} AI courses for companies, from the boardroom to the build team.</p>
              <p className="mt-2 text-a-muted">Customised to your documents and workflows. Onsite in Pune, at your office or virtual.</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-a-ink px-6 py-3 font-semibold text-a-paper transition group-hover:bg-a-brand group-hover:text-a-on-brand md:self-auto">
              Team training <Arrow className="transition group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {/* ── FAQ + enquiry ────────────────────────────────────────────────── */}
      <section id="enquire" className="scroll-mt-24 bg-a-sunk py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <SectionTitle eyebrow="Questions" title="Everything you want to ask before you join" />
              <div className="mt-12"><Faq items={programFaq} /></div>
            </div>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <EnquiryForm title="Talk to a mentor" subtitle={`Tell us where you are and the job you want. We reply with the right program, fees and the next batch. Or write to ${brochure.email}.`} />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
