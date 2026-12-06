import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { academy } from '@/data/academy.data'
import { formatLpa, placementStats, visiblePlacements, type Placement } from '@/data/placements.data'
import { allCourses, brochure, cohortCourse, courseHref, tracks } from '@/data/training.data'
import CourseExplorer from '@/components/academy/CourseExplorer'
import EnquiryForm from '@/components/academy/EnquiryForm'
import PlacementWall from '@/components/academy/PlacementWall'
import { Check, Eyebrow, Faq, LearnerPhoto, LevelPill, SampleTag, SectionTitle } from '@/components/academy/ui'

export const metadata: Metadata = {
  title: 'Academy: AI courses and mentorship | uniAiverse',
  description:
    'Hands-on AI courses and a 12-week Generative & Agentic AI mentorship cohort. 25 courses in 10 tracks for individuals and teams, onsite in Pune or virtual, with verified certificates.',
}

const corporateCount = allCourses.filter((c) => !c.track.individual).length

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

/** Hero right side: learner portraits with their outcomes. */
function HeroCollage({ people }: { people: Placement[] }) {
  const [a, b, c] = people
  return (
    <div className="relative mx-auto aspect-[5/5.4] w-full max-w-[560px]">
      <div className="absolute left-[18%] top-0 h-[74%] w-[60%] overflow-hidden rounded-[2.5rem] bg-a-sunk shadow-[0_40px_80px_-40px_rgba(23,24,28,0.45)]">
        <Image src={a.photo!} alt="" fill priority sizes="(min-width: 1024px) 340px, 60vw" className="object-cover" />
        {a.sample && <SampleTag className="absolute right-4 top-4" />}
      </div>
      <div className="absolute bottom-0 left-0 h-[42%] w-[40%] overflow-hidden rounded-[2rem] bg-a-sunk ring-8 ring-a-paper">
        <Image src={b.photo!} alt="" fill sizes="(min-width: 1024px) 220px, 40vw" className="object-cover" />
      </div>
      <div className="absolute bottom-[6%] right-0 h-[38%] w-[36%] overflow-hidden rounded-[2rem] bg-a-sunk ring-8 ring-a-paper">
        <Image src={c.photo!} alt="" fill sizes="(min-width: 1024px) 200px, 36vw" className="object-cover" />
      </div>

      {/* outcome cards */}
      <div className="animate-rise-in absolute right-[-2%] top-[10%] w-56 rounded-2xl border border-a-line bg-a-card/95 p-4 shadow-xl backdrop-blur [animation-delay:250ms]">
        <p className="text-xs font-semibold uppercase tracking-wider text-a-success">Placed</p>
        <p className="mt-1 font-display text-2xl text-a-ink">{formatLpa(a.packageLpa)}</p>
        <p className="text-sm text-a-muted">{[a.name, a.role].filter(Boolean).join(' · ')}</p>
      </div>
      {b.before && b.role && <div className="animate-rise-in absolute left-[-4%] top-[44%] flex items-center gap-3 rounded-2xl border border-a-line bg-a-card/95 py-3 pl-3 pr-4 shadow-xl backdrop-blur [animation-delay:450ms]">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-a-brand-soft text-a-brand" aria-hidden="true">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 14l4-4 3 3 7-7M13 6h4v4" /></svg>
        </span>
        <span className="text-sm leading-tight">
          <span className="block font-semibold text-a-ink">{b.before}</span>
          <span className="block text-a-muted">→ {b.role}</span>
        </span>
      </div>}
    </div>
  )
}

/** Hero right side when no placements can be shown yet: the cohort and a few courses. */
function HeroCourses() {
  const picks = ['genai-engineer', 'agentic-ai-engineer', 'ai-for-all'].map((id) => allCourses.find((c) => c.id === id)!)
  return (
    <div className="relative mx-auto w-full max-w-[520px] space-y-4">
      <Link href={courseHref(cohortCourse.id)} className="block rounded-[2rem] bg-a-ink p-8 text-a-paper shadow-2xl transition hover:-translate-y-1">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">12-week cohort</p>
        <p className="mt-3 font-display text-3xl leading-tight">{cohortCourse.title}</p>
        <p className="mt-3 opacity-75">{cohortCourse.detail}</p>
      </Link>
      {picks.map((c) => (
        <Link key={c.id} href={courseHref(c.id)} className="flex items-center justify-between gap-4 rounded-2xl border border-a-line bg-a-card px-5 py-4 transition hover:border-a-ink/25">
          <span className="font-semibold text-a-ink">{c.title}</span>
          <span className="flex items-center gap-3"><LevelPill level={c.level} /><span className="text-sm text-a-muted">{c.duration}</span></span>
        </Link>
      ))}
    </div>
  )
}

export default function AcademyPage() {
  const placed = visiblePlacements()
  const stats = placementStats(placed)
  const withPhotos = placed.filter((p) => p.photo)
  const companies = [...new Set(placed.map((p) => p.company).filter((c): c is string => !!c))]
  const voices = placed.filter((p) => p.quote).slice(0, 3)

  return (
    <main>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-a-brand-soft blur-3xl opacity-70" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-a-accent-soft blur-3xl opacity-60" aria-hidden="true" />
        <div className="container relative mx-auto px-6">
          <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
            <div className="animate-rise-in">
              <Eyebrow className="mb-7">{academy.hero.kicker}</Eyebrow>
              <h1 className="font-display text-[2.9rem] leading-[1.02] tracking-tight text-a-ink sm:text-6xl xl:text-7xl text-balance">
                {academy.hero.title[0]}{' '}
                <span className="italic text-a-brand">{academy.hero.title[1]}</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-a-muted md:text-xl">{academy.hero.lead}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="#courses" className="rounded-full bg-a-ink px-7 py-4 text-center font-semibold text-a-paper transition hover:bg-a-brand hover:text-a-on-brand">
                  Explore the courses
                </Link>
                <Link href="#enquire" className="rounded-full border border-a-line bg-a-card px-7 py-4 text-center font-semibold text-a-ink transition hover:border-a-ink/30">
                  Talk to an advisor
                </Link>
              </div>

              {placed.length >= 3 ? (
                <div className="mt-10 flex items-center gap-4">
                  <AvatarStack people={placed.slice(0, 5)} />
                  <p className="text-sm leading-snug text-a-muted">
                    <span className="font-semibold text-a-ink">{stats.placed} learners</span> placed,<br className="hidden sm:block" />{' '}
                    with packages up to <span className="font-semibold text-a-ink">{formatLpa(stats.highest)}</span>
                  </p>
                </div>
              ) : null}

              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-y-6 border-t border-a-line pt-8 sm:grid-cols-4">
                {[
                  [String(corporateCount), 'courses'],
                  [String(tracks.length), 'tracks'],
                  ['L1–L4', 'levels'],
                  ['12 wk', 'mentorship cohort'],
                ].map(([v, l]) => (
                  <div key={l}>
                    <dt className="sr-only">{l}</dt>
                    <dd className="font-display text-3xl text-a-ink">{v}</dd>
                    <dd className="text-sm text-a-muted">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {withPhotos.length >= 3 ? <HeroCollage people={withPhotos.slice(0, 3)} /> : <HeroCourses />}
          </div>
        </div>
      </section>

      {/* ── Where learners work ──────────────────────────────────────────── */}
      {companies.length > 0 && (
        <section aria-label="Where our learners work" className="border-y border-a-line bg-a-card py-8">
          <div className="container mx-auto flex flex-col items-center gap-6 px-6 md:flex-row">
            <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-a-muted">Our learners now work at</p>
            <div className="marquee marquee-mask relative w-full overflow-hidden">
              <ul className="animate-marquee flex w-max gap-12">
                {[...companies, ...companies].map((c, i) => (
                  <li key={i} aria-hidden={i >= companies.length} className="whitespace-nowrap font-display text-xl text-a-ink/60">{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ── Placed learners ──────────────────────────────────────────────── */}
      {placed.length > 0 && (
        <section id="placements" className="scroll-mt-24 py-24 md:py-32">
          <div className="container mx-auto px-6">
            <div className="mb-14 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
              <SectionTitle eyebrow="Placed learners" title={<>Real people. <span className="italic">Real offer letters.</span></>}
                lead="They put in the work, built real projects and walked into interviews ready. These are the offers that followed." />
              <dl className={`grid ${stats.companies ? 'grid-cols-3' : 'grid-cols-2'} divide-x divide-a-line rounded-3xl border border-a-line bg-a-card`}>
                {[
                  [String(stats.placed), 'learners placed'],
                  [formatLpa(stats.highest), 'highest package'],
                  ...(stats.companies ? [[String(stats.companies), 'hiring companies']] : []),
                ].map(([v, l]) => (
                  <div key={l} className="px-5 py-5 md:px-8">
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

      {/* ── Two paths ────────────────────────────────────────────────────── */}
      <section className="bg-a-sunk py-24 md:py-32">
        <div className="container mx-auto px-6">
          <SectionTitle center eyebrow="Two ways in" title="Learning for you, or for your whole team" />
          <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-2">
            {academy.paths.map((p, i) => (
              <div key={p.id} className={`flex flex-col rounded-[2rem] p-8 md:p-10 ${i === 0 ? 'bg-a-ink text-a-paper' : 'border border-a-line bg-a-card text-a-ink'}`}>
                <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${i === 0 ? 'opacity-70' : 'text-a-accent'}`}>{p.eyebrow}</p>
                <h3 className="mt-4 font-display text-3xl leading-tight md:text-4xl">{p.title}</h3>
                <p className={`mt-4 leading-relaxed ${i === 0 ? 'opacity-75' : 'text-a-muted'}`}>{p.body}</p>
                <ul className="mt-7 space-y-3">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3"><Check className={i === 0 ? 'opacity-80' : 'text-a-success'} />{pt}</li>
                  ))}
                </ul>
                <Link href={p.cta.href} className={`mt-10 inline-flex self-start rounded-full px-6 py-3 font-semibold transition ${i === 0 ? 'bg-a-paper text-a-ink hover:opacity-90' : 'bg-a-ink text-a-paper hover:bg-a-brand hover:text-a-on-brand'}`}>
                  {p.cta.label} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Course explorer ──────────────────────────────────────────────── */}
      <section id="courses" className="scroll-mt-24 py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle eyebrow="The catalogue" title="Find the course that moves you forward"
              lead={brochure.legend} />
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
          <SectionTitle center eyebrow="Why learners choose us" title="Not another course you forget by Monday" />
          <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-[2rem] border border-a-line bg-a-card">
            <table className="w-full text-left">
              <caption className="sr-only">How uniAiverse Academy compares with a typical AI course</caption>
              <thead>
                <tr className="border-b border-a-line">
                  <th scope="col" className="hidden w-1/4 px-6 py-5 md:table-cell"><span className="sr-only">Topic</span></th>
                  <th scope="col" className="px-6 py-5 font-display text-lg font-normal text-a-ink">{academy.comparison.us}</th>
                  <th scope="col" className="px-6 py-5 font-display text-lg font-normal text-a-muted">{academy.comparison.them}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-a-line">
                {academy.comparison.rows.map((r) => (
                  <tr key={r.topic} className="align-top">
                    <th scope="row" className="hidden px-6 py-5 text-sm font-semibold text-a-muted md:table-cell">{r.topic}</th>
                    <td className="px-6 py-5">
                      <span className="flex items-start gap-3 font-medium text-a-ink"><Check className="mt-0.5 text-a-success" /><span><span className="block text-xs font-semibold uppercase tracking-wider text-a-muted md:hidden">{r.topic}</span>{r.us}</span></span>
                    </td>
                    <td className="px-6 py-5 text-a-muted">
                      <span className="flex items-start gap-3"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden="true">—</span><span><span className="block text-xs font-semibold uppercase tracking-wider md:hidden">&nbsp;</span>{r.them}</span></span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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

      {/* ── Voices ───────────────────────────────────────────────────────── */}
      {voices.length > 0 && (
        <section className="bg-a-sunk py-24 md:py-32">
          <div className="container mx-auto px-6">
            <SectionTitle center eyebrow="In their words" title="What changed for them" />
            <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-3">
              {voices.map((v) => (
                <figure key={v.id} className="flex min-w-0 flex-col rounded-[2rem] border border-a-line bg-a-card p-8">
                  <span className="font-display text-6xl leading-none text-a-accent" aria-hidden="true">“</span>
                  <blockquote className="mt-2 flex-1 font-display text-xl leading-relaxed text-a-ink">{v.quote}</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4 border-t border-a-line pt-6">
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                      <LearnerPhoto p={v} sizes="48px" small />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-a-ink">{v.name}</span>
                      <span className="block truncate text-sm text-a-muted">{[v.role, formatLpa(v.packageLpa)].filter(Boolean).join(' · ')}</span>
                    </span>
                    {v.sample && <SampleTag className="!bg-a-sunk !text-a-muted" />}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ + enquiry ────────────────────────────────────────────────── */}
      <section id="enquire" className="scroll-mt-24 py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <SectionTitle eyebrow="Questions" title="Everything you want to ask before you enrol" />
              <div className="mt-12"><Faq items={academy.faq} /></div>
            </div>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <EnquiryForm subtitle={`Tell us where you are and where you want to be. Or write to ${brochure.email}.`} />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
