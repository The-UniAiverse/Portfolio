import type { Metadata } from 'next'
import Link from 'next/link'
import { academy } from '@/data/academy.data'
import { allCourses, brochure, tracks } from '@/data/training.data'
import CourseExplorer from '@/components/academy/CourseExplorer'
import EnquiryForm from '@/components/academy/EnquiryForm'
import { Check, Eyebrow, Faq, LevelPill, SectionTitle } from '@/components/academy/ui'

export const metadata: Metadata = {
  title: 'AI training for teams: corporate courses & workshops | uniAiverse Academy',
  description: `${allCourses.length} role-based AI courses in ${tracks.length} tracks, from AI for All to Agentic AI, customised to your company. Onsite in Pune, at your office or virtual, with verified certificates.`,
  alternates: { canonical: '/academy/teams' },
}

export default function TeamsPage() {
  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-a-brand-soft blur-3xl opacity-70" aria-hidden="true" />
        <div className="container relative mx-auto px-6">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-a-muted">
            <ol className="flex items-center gap-2">
              <li><Link href="/academy" className="hover:text-a-ink">Academy</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-a-ink">For teams</li>
            </ol>
          </nav>
          <div className="max-w-4xl animate-rise-in">
            <Eyebrow className="mb-7">{academy.teams.kicker}</Eyebrow>
            <h1 className="font-display text-[2.7rem] leading-[1.04] tracking-tight text-a-ink sm:text-6xl xl:text-7xl text-balance">
              {academy.teams.title[0]} <span className="italic text-a-brand">{academy.teams.title[1]}</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-a-muted md:text-xl">{academy.teams.lead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#courses" className="rounded-full bg-a-ink px-7 py-4 text-center font-semibold text-a-paper transition hover:bg-a-brand hover:text-a-on-brand">Browse team courses</a>
              <a href="#enquire" className="rounded-full border border-a-line bg-a-card px-7 py-4 text-center font-semibold text-a-ink transition hover:border-a-ink/30">Plan training for your team</a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-2">
              {brochure.chips.map((c) => (
                <li key={c.text} className="rounded-full border border-a-line bg-a-card px-3.5 py-1.5 text-sm text-a-ink"><span aria-hidden="true">{c.icon}</span> {c.text}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Catalogue ────────────────────────────────────────────────────── */}
      <section id="courses" className="scroll-mt-24 border-t border-a-line py-20 md:py-28">
        <div className="container mx-auto px-6">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle eyebrow="The catalogue" title={`${allCourses.length} courses, ${tracks.length} tracks`} lead={brochure.legend} />
            <div className="flex flex-wrap gap-2" aria-label="Levels">
              {([1, 2, 3, 4] as const).map((l) => <LevelPill key={l} level={l} />)}
            </div>
          </div>
          <CourseExplorer />
        </div>
      </section>

      {/* ── Comparison ───────────────────────────────────────────────────── */}
      <section className="bg-a-sunk py-24 md:py-32">
        <div className="container mx-auto px-6">
          <SectionTitle center eyebrow="Why teams choose us" title="Training that changes how people work on Monday" />
          <div className="mx-auto mt-14 max-w-5xl divide-y divide-a-line overflow-hidden rounded-[2rem] border border-a-line bg-a-card">
            <div className="hidden grid-cols-[1fr_1.4fr_1.4fr] gap-6 px-6 py-5 md:grid">
              <span />
              <span className="font-display text-lg text-a-ink">{academy.comparison.us}</span>
              <span className="font-display text-lg text-a-muted">{academy.comparison.them}</span>
            </div>
            {academy.comparison.rows.map((r) => (
              <div key={r.topic} className="grid gap-2 px-6 py-5 md:grid-cols-[1fr_1.4fr_1.4fr] md:gap-6">
                <span className="text-sm font-semibold text-a-muted">{r.topic}</span>
                <span className="flex items-start gap-3 font-medium text-a-ink"><Check className="mt-0.5 text-a-success" />{r.us}</span>
                <span className="flex items-start gap-3 text-a-muted"><span className="w-5 shrink-0 text-center" aria-hidden="true">—</span>{r.them}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <SectionTitle eyebrow="How it works" title="From first call to verified certificate" />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-a-line bg-a-line md:grid-cols-2 lg:grid-cols-4">
            {brochure.process.map((p, i) => (
              <li key={p.title} className="bg-a-card p-8">
                <span className="font-display text-5xl italic text-a-brand/80">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold text-a-ink">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-a-muted">{p.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── FAQ + enquiry ────────────────────────────────────────────────── */}
      <section id="enquire" className="scroll-mt-24 bg-a-sunk py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <SectionTitle eyebrow="Questions" title="What teams ask before they book" />
              <div className="mt-12"><Faq items={academy.faq} /></div>
            </div>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <EnquiryForm defaultWho="team" title="Plan training for your team"
                subtitle={`Tell us the roles and the goal; we reply with a plan and a quote. Or write to ${brochure.email}.`} />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
