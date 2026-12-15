import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import LightShell from '@/components/LightShell'
import { Reveal, Timeline, TimelineStop } from '@/components/work/Motion'
import { Check, Eyebrow, SectionTitle } from '@/components/academy/ui'
import { featured, guideMe, industries, projects, results, sectors, type AiWork, type Project } from '@/data/work.data'

export const metadata: Metadata = {
  title: 'Our work | uniAiverse',
  description:
    'Selected projects by uniAiverse: a booking platform for the Indian Army’s artillery museum, a college website and ERP, a D2C coffee brand with AI order agents, a dermatology clinic booking platform, a real-estate automation pipeline, and GuideMe, our offline AI platform.',
}

/** AI work delivered for the same client, appended under its website case study. */
function AiBlock({ ai }: { ai: AiWork }) {
  return (
    <div className="mt-10 rounded-3xl border border-a-line bg-a-card p-6 md:p-7">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-a-brand">Also delivered · {ai.kind}</p>
      <h3 className="mt-3 text-xl font-semibold text-a-ink">{ai.title}</h3>
      <p className="mt-2 leading-relaxed text-a-muted">{ai.summary}</p>
      <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-t border-a-line pt-6">
        {ai.results.map((r) => (
          <div key={r.label}>
            <dt className="sr-only">{r.label}</dt>
            <dd>
              <span className="block font-display text-5xl leading-none tracking-tight text-a-ink">{r.value}</span>
              <span className="mt-2 block text-sm text-a-muted">{r.label}</span>
            </dd>
          </div>
        ))}
      </dl>
      <ul className="mt-6 flex flex-wrap gap-2">
        {ai.built.map((b) => (
          <li key={b} className="rounded-full bg-a-sunk px-3 py-1 text-sm text-a-ink">{b}</li>
        ))}
      </ul>
    </div>
  )
}

const host = (url: string) => new URL(url).host.replace(/^www\./, '')

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-4 w-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 14L14 6M7 6h7v7" />
    </svg>
  )
}

/** Desktop screenshot in a browser frame with the phone view overlapping it. */
function Showcase({ p }: { p: Project }) {
  if (!p.shots || !p.url) return null
  return (
    <div className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${p.tint} px-6 pt-8 pb-14 sm:px-10 sm:pt-12 md:pb-20`}>
      <div className="relative mr-[14%] overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)] ring-1 ring-black/10 transition duration-700 group-hover:-translate-y-1">
        <div className="flex items-center gap-2 border-b border-black/5 bg-[#f4f4f5] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-zinc-500">{host(p.url)}</span>
        </div>
        <div className="relative aspect-[16/10]">
          <Image src={p.shots.desktop} alt={`${p.client} website on desktop`} fill sizes="(min-width: 1024px) 560px, 80vw" className="object-cover object-top" />
        </div>
      </div>
      <div className="absolute bottom-6 right-6 w-[26%] min-w-[96px] max-w-[170px] overflow-hidden rounded-[1.6rem] border-[5px] border-zinc-900 bg-zinc-900 shadow-2xl transition duration-700 group-hover:-translate-y-2 sm:bottom-8 sm:right-8">
        <div className="relative aspect-[390/844] overflow-hidden rounded-[1.15rem]">
          <Image src={p.shots.mobile} alt={`${p.client} website on a phone`} fill sizes="170px" className="object-cover object-top" />
        </div>
      </div>
    </div>
  )
}

/** Illustration for the Indian Army project (no public site to screenshot; no insignia used). */
function MuseumPass() {
  return (
    <div className="relative mx-auto w-full max-w-sm rotate-[-4deg] transition duration-700 group-hover:rotate-0" aria-hidden="true">
      <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-[#c9a646]/25" />
      <div className="relative overflow-hidden rounded-3xl bg-[#f3ecd9] text-[#1f2a1d] shadow-2xl">
        <div className="px-7 pt-7 pb-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#6b5b2e]">Visit pass</p>
          <p className="mt-3 font-display text-3xl leading-tight">Artillery Museum</p>
          <div className="mt-6 grid grid-cols-3 gap-3 text-xs">
            {['Date', 'Slot', 'Visitors'].map((l) => (
              <div key={l}>
                <p className="uppercase tracking-wider text-[#6b5b2e]/80">{l}</p>
                <div className="mt-1.5 h-2.5 rounded-full bg-[#1f2a1d]/15" />
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex items-center">
          <span className="absolute -left-3 h-6 w-6 rounded-full bg-[#121a10]" />
          <span className="w-full border-t-2 border-dashed border-[#1f2a1d]/20" />
          <span className="absolute -right-3 h-6 w-6 rounded-full bg-[#121a10]" />
        </div>
        <div className="flex items-end justify-between px-7 pt-5 pb-7">
          <div className="flex h-12 items-end gap-[3px]">
            {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2].map((w, i) => (
              <span key={i} className="h-full bg-[#1f2a1d]" style={{ width: w * 1.5 }} />
            ))}
          </div>
          <span className="rounded-full bg-[#1f2a1d] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#f3ecd9]">Confirmed</span>
        </div>
      </div>
    </div>
  )
}

function Built({ items, tone = 'light' }: { items: string[]; tone?: 'light' | 'dark' }) {
  return (
    <ul className="space-y-2.5">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-3">
          <Check className={tone === 'dark' ? 'text-[#d9bf6a]' : 'text-a-success'} />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  )
}

export default function WorkPage() {
  return (
    <LightShell cta={{ label: 'Start a project', href: '#start' }}>
      <main>
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-a-brand-soft blur-3xl opacity-70" aria-hidden="true" />
          <div className="container relative mx-auto px-6">
            <div className="max-w-4xl animate-rise-in">
              <Eyebrow className="mb-7">Selected work</Eyebrow>
              <h1 className="font-display text-[2.9rem] leading-[1.02] tracking-tight text-a-ink sm:text-6xl xl:text-7xl text-balance">
                Built, shipped, <span className="italic text-a-brand">and live.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-a-muted md:text-xl">
                A booking platform for the Indian Army, a college ERP, a D2C coffee brand and more, plus the AI agents
                and automation running inside some of them. Designed, built and shipped by the same team that builds our AI products.
              </p>
              <ul className="mt-9 flex flex-wrap gap-2" aria-label="Sectors">
                {sectors.map((s) => (
                  <li key={s} className="rounded-full border border-a-line bg-a-card px-4 py-1.5 text-sm font-medium text-a-ink">{s}</li>
                ))}
              </ul>
            </div>
            {results.length > 0 && (
              <dl className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-a-line bg-a-line sm:grid-cols-3">
                {results.map((r, i) => (
                  <Reveal key={r.label} delay={i * 120} className="bg-a-card p-7">
                    <dt className="sr-only">{r.label}, {r.client}</dt>
                    <dd>
                      <span className="block font-display text-5xl leading-none tracking-tight text-a-ink md:text-6xl">{r.value}</span>
                      <span className="mt-3 block font-medium text-a-ink">{r.label}</span>
                      <span className="mt-1 block text-sm text-a-muted">{r.client}</span>
                    </dd>
                  </Reveal>
                ))}
              </dl>
            )}
          </div>
        </section>

        {/* ── Projects, as a timeline: Indian Army first, then the rest ─────── */}
        <section aria-labelledby="featured-title" className="pb-24 md:pb-32">
          <div className="container mx-auto px-6">
            <Timeline>
            <div className="space-y-24 md:space-y-32">
            <TimelineStop n={1} label={featured.sector}>
            <article id={featured.id} className={`group relative scroll-mt-28 overflow-hidden rounded-[2.5rem] bg-gradient-to-br ${featured.tint} p-8 text-[#efe9d8] md:p-14`}>
              <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#c9a646]/15 blur-3xl" aria-hidden="true" />
              <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d9bf6a]">
                    01 · Featured · {featured.sector}
                  </p>
                  <p className="mt-6 text-lg font-medium text-[#efe9d8]/80">{featured.client}</p>
                  <h2 id="featured-title" className="mt-2 font-display text-4xl leading-[1.08] md:text-5xl text-balance">{featured.title}</h2>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#efe9d8]/75">{featured.summary}</p>
                  <div className="mt-8 text-[#efe9d8]/90"><Built items={featured.built} tone="dark" /></div>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {featured.tags.map((t) => (
                      <li key={t} className="rounded-full border border-[#efe9d8]/20 px-3.5 py-1 text-sm text-[#efe9d8]/80">{t}</li>
                    ))}
                  </ul>
                </div>
                <MuseumPass />
              </div>
            </article>
            </TimelineStop>

            {projects.map((p, i) => (
              <TimelineStop key={p.id} n={i + 2} label={p.sector}>
              <article id={p.id} className="group grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={i % 2 ? 'lg:order-2' : ''}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.client} (opens in a new tab)`} className="block">
                    <Showcase p={p} />
                  </a>
                </div>
                <div className={i % 2 ? 'lg:order-1' : ''}>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-a-accent">
                    {String(i + 2).padStart(2, '0')} · {p.sector}{p.place ? ` · ${p.place}` : ''}
                  </p>
                  <p className="mt-5 text-lg font-medium text-a-muted">{p.client}</p>
                  <h2 className="mt-1 font-display text-4xl leading-[1.08] text-a-ink md:text-[2.75rem] text-balance">{p.title}</h2>
                  <p className="mt-5 text-lg leading-relaxed text-a-muted">{p.summary}</p>
                  <div className="mt-7 text-a-ink"><Built items={p.built} /></div>
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-a-ink px-6 py-3 font-semibold text-a-paper transition hover:bg-a-brand hover:text-a-on-brand">
                        Visit {host(p.url)} <Arrow />
                      </a>
                    )}
                    <ul className="flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <li key={t} className="rounded-full border border-a-line px-3 py-1 text-sm text-a-muted">{t}</li>
                      ))}
                    </ul>
                  </div>
                  {p.ai && <AiBlock ai={p.ai} />}
                </div>
              </article>
              </TimelineStop>
            ))}
            </div>
            </Timeline>
          </div>
        </section>

        {/* ── Our product: GuideMe ─────────────────────────────────────────── */}
        <section id="guideme" aria-labelledby="guideme-title" className="scroll-mt-24 pb-24 md:pb-32">
          <div className="container mx-auto px-6">
            <Reveal>
            <article className="relative overflow-hidden rounded-[2.5rem] bg-a-ink p-8 text-a-paper md:p-14">
              <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-a-brand/30 blur-3xl" aria-hidden="true" />
              <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] opacity-60">
                    {String(projects.length + 2).padStart(2, '0')} · Our product · Offline AI
                  </p>
                  <p className="mt-6 text-lg font-medium opacity-80">{guideMe.name} {guideMe.version}</p>
                  <h2 id="guideme-title" className="mt-2 font-display text-4xl leading-[1.08] md:text-5xl text-balance">{guideMe.title}</h2>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-75">{guideMe.summary}</p>
                  <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                    {guideMe.links.map((l, i) => (
                      <Link key={l.href} href={l.href}
                        className={i === 0
                          ? 'rounded-full bg-a-paper px-6 py-3 font-semibold text-a-ink transition hover:opacity-90'
                          : 'font-semibold opacity-85 underline-offset-4 hover:underline'}>
                        {l.label} →
                      </Link>
                    ))}
                  </div>
                </div>
                <ul className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2">
                  {guideMe.features.map((f) => (
                    <li key={f.title} className="bg-a-ink p-6">
                      <p className="font-semibold">{f.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed opacity-70">{f.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            </Reveal>
          </div>
        </section>

        {/* ── Industries ───────────────────────────────────────────────────── */}
        <section aria-labelledby="industries-title" className="border-t border-a-line py-24 md:py-28">
          <div className="container mx-auto px-6">
            <SectionTitle eyebrow="Industries" title={<span id="industries-title">Where our work runs today</span>} />
            <ol className="mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-a-line bg-a-line sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((ind, i) => (
                <li key={ind.name} className="bg-a-card">
                  <Reveal delay={(i % 3) * 120} className="flex h-full flex-col p-7">
                  <span className="font-display text-3xl text-a-brand">{String(i + 1).padStart(2, '0')}</span>
                  <p className="mt-4 text-lg font-semibold text-a-ink">{ind.name}</p>
                  <p className="mt-1.5 flex-1 leading-relaxed text-a-muted">{ind.text}</p>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-a-muted">{ind.client}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── What we build ────────────────────────────────────────────────── */}
        <section className="bg-a-sunk py-24 md:py-28">
          <div className="container mx-auto px-6">
            <SectionTitle eyebrow="What we build" title="From a booking engine to an AI agent" />
            <ul className="mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-a-line bg-a-line sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: '🎟️', title: 'Booking platforms', text: 'Slots, visitors and confirmations, for museums, clinics and services.' },
                { icon: '🏫', title: 'ERPs and portals', text: 'The systems that run an institution, end to end.' },
                { icon: '✨', title: 'Brand websites', text: 'Story-led sites that make a product feel like a world.' },
                { icon: '🤖', title: 'AI products', text: 'Assistants, agents and automation, built into the apps you use.' },
              ].map((c) => (
                <li key={c.title} className="bg-a-card p-7">
                  <span className="text-2xl" aria-hidden="true">{c.icon}</span>
                  <p className="mt-4 text-lg font-semibold text-a-ink">{c.title}</p>
                  <p className="mt-1.5 leading-relaxed text-a-muted">{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Start a project ──────────────────────────────────────────────── */}
        <section id="start" className="scroll-mt-24 py-24 md:py-32">
          <div className="container mx-auto px-6">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-a-ink px-8 py-16 text-center text-a-paper md:px-16 md:py-20">
              <div className="pointer-events-none absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-a-brand/30 blur-3xl" aria-hidden="true" />
              <p className="relative text-xs font-semibold uppercase tracking-[0.25em] opacity-60">Your turn</p>
              <h2 className="relative mx-auto mt-5 max-w-3xl font-display text-4xl leading-tight md:text-6xl text-balance">
                Your product could be <span className="italic">the next one here.</span>
              </h2>
              <p className="relative mx-auto mt-6 max-w-xl text-lg opacity-70">
                Tell us what you are building. We will come back with how we would build it, how long it takes and what it costs.
              </p>
              <div className="relative mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/#contact" className="rounded-full bg-a-paper px-7 py-4 font-semibold text-a-ink transition hover:opacity-90">
                  Start a project
                </Link>
                <Link href="/services#engineering" className="rounded-full border border-a-paper/25 px-7 py-4 font-semibold text-a-paper transition hover:border-a-paper/60">
                  See how we build
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </LightShell>
  )
}
