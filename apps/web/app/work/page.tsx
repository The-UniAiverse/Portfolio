import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import LightShell from '@/components/LightShell'
import { Check, Eyebrow, SectionTitle } from '@/components/academy/ui'
import { aiProjects, featured, guideMe, headlineResults, projects, sectors, type Project } from '@/data/work.data'

export const metadata: Metadata = {
  title: 'Our work | uniAiverse',
  description:
    'Selected work by uniAiverse: GuideMe, our offline AI platform; an enquiry automation pipeline that cut manual cost by 70%; AI agents that grew a D2C brand’s profit by 32%; and platforms for the Indian Army, a college group and a clinic.',
}

const host = (url: string) => new URL(url).host.replace(/^www\./, '')
const num = (n: number) => String(n).padStart(2, '0')

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-4 w-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 14L14 6M7 6h7v7" />
    </svg>
  )
}

// ── Illustrations (projects with no public site to screenshot) ─────────────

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

/** GuideMe running locally: files in, an answer with its sources, score and steps out. */
function GuideMeWindow() {
  const files = ['PDF', 'DOCX', 'PPTX', 'XLSX', 'CSV', 'Parquet', 'MP3', 'MP4', 'PNG']
  return (
    <div className="relative mx-auto w-full max-w-md transition duration-700 group-hover:-translate-y-1" aria-hidden="true">
      <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl bg-sky-400/15" />
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b1322] shadow-2xl">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-2 text-[11px] text-white/50">GuideMe 6.1 · this computer</span>
          <span className="ml-auto inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Cloud locked
          </span>
        </div>
        <div className="space-y-4 p-5">
          <div className="flex flex-wrap gap-1.5">
            {files.map((f) => (
              <span key={f} className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-white/70">{f}</span>
            ))}
          </div>
          <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-sky-300 px-3.5 py-2 text-xs font-medium text-slate-900">
            Compare the risks across these reports
          </div>
          <div className="rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.06] p-4">
            <div className="space-y-2">
              <div className="h-2 w-11/12 rounded-full bg-white/25" />
              <div className="h-2 w-4/5 rounded-full bg-white/20" />
              <div className="h-2 w-2/3 rounded-full bg-white/15" />
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5 text-[10px] font-semibold uppercase tracking-wider">
              <span className="rounded-full bg-sky-300/15 px-2.5 py-1 text-sky-200">Sources</span>
              <span className="rounded-full bg-amber-300/15 px-2.5 py-1 text-amber-200">Scores</span>
              <span className="rounded-full bg-violet-300/15 px-2.5 py-1 text-violet-200">Steps</span>
            </div>
          </div>
          <p className="text-center text-[10px] uppercase tracking-[0.2em] text-white/40">macOS · Windows · Linux</p>
        </div>
      </div>
    </div>
  )
}

/** Future Spaces: agents and customers raise an enquiry, the pipeline resolves it. */
function EnquiryPipeline() {
  const node = 'rounded-2xl border border-[#1c1a17]/10 bg-white px-4 py-3 text-sm font-semibold text-[#1c1a17] shadow-sm'
  const down = <span className="mx-auto block h-6 w-px bg-[#1c1a17]/25" />
  return (
    <div className="relative mx-auto w-full max-w-sm py-2" aria-hidden="true">
      <div className="grid grid-cols-2 gap-3">
        <div className={`${node} text-center`}>👤 Customers</div>
        <div className={`${node} text-center`}>🧑‍💼 Agents</div>
      </div>
      {down}
      <div className={`${node} text-center`}>Enquiry raised</div>
      {down}
      <div className="rounded-2xl bg-[#1c1a17] px-4 py-4 text-center text-[#f8f3ea] shadow-xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#d9bf6a]">Automation pipeline</p>
        <div className="mt-3 flex justify-center gap-1.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="h-1.5 w-8 rounded-full bg-[#d9bf6a]" style={{ opacity: 0.35 + i * 0.15 }} />
          ))}
        </div>
      </div>
      {down}
      <div className={`${node} flex items-center justify-center gap-2 text-emerald-700`}>
        <Check className="text-emerald-600" /> Enquiry resolved
      </div>
    </div>
  )
}

/** SOLH: one agent tracks orders, another keeps clients in the loop. */
function OrderAgents() {
  const orders = [
    { id: '#1042', status: 'Delivered', tone: 'bg-emerald-400/20 text-emerald-200' },
    { id: '#1043', status: 'In transit', tone: 'bg-sky-400/20 text-sky-200' },
    { id: '#1044', status: 'Packed', tone: 'bg-amber-300/20 text-amber-200' },
  ]
  return (
    <div className="relative mx-auto w-full max-w-md space-y-3 transition duration-700 group-hover:-translate-y-1" aria-hidden="true">
      <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e8c9a3]">🤖 Order agent</p>
        <ul className="mt-3 space-y-2">
          {orders.map((o) => (
            <li key={o.id} className="flex items-center justify-between rounded-xl bg-black/20 px-3 py-2 text-xs text-white/80">
              <span className="font-mono">{o.id}</span>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${o.tone}`}>{o.status}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex justify-center"><span className="h-5 w-px bg-white/25" /></div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#e8c9a3]">🤝 Client agent</p>
        <div className="mt-3 w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-[#e8c9a3] px-3.5 py-2 text-xs font-medium text-[#2a1a0f]">
          Your order #1043 is on its way and arrives tomorrow.
        </div>
        <div className="ml-auto mt-2 w-fit rounded-2xl rounded-br-md bg-white/10 px-3.5 py-2 text-xs text-white/80">Great, thanks!</div>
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

function Visual({ p }: { p: Project }) {
  switch (p.visual) {
    case 'guideme':
      return <GuideMeWindow />
    case 'museum-pass':
      return <MuseumPass />
    case 'enquiry-pipeline':
    case 'order-agents':
      return (
        <div className={`rounded-[2rem] bg-gradient-to-br ${p.tint} px-6 py-10 sm:px-10 sm:py-14`}>
          {p.visual === 'enquiry-pipeline' ? <EnquiryPipeline /> : <OrderAgents />}
        </div>
      )
    default:
      return p.url ? (
        <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.client} (opens in a new tab)`} className="block">
          <Showcase p={p} />
        </a>
      ) : null
  }
}

// ── Building blocks ─────────────────────────────────────────────────────────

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

function Results({ results }: { results: NonNullable<Project['results']> }) {
  return (
    <dl className="flex flex-wrap gap-x-10 gap-y-5">
      {results.map((r) => (
        <div key={r.label}>
          <dt className="sr-only">{r.label}</dt>
          <dd>
            <span className="block font-display text-5xl leading-none tracking-tight text-a-brand md:text-6xl">{r.value}</span>
            <span className="mt-2 block text-sm font-medium text-a-muted">{r.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** Large dark card: our product, and the featured platform. */
function FeatureCard({ p, n, label, accent, titleId }: { p: Project; n: number; label: string; accent: string; titleId: string }) {
  return (
    <article id={p.id} className={`group relative scroll-mt-28 overflow-hidden rounded-[2.5rem] bg-gradient-to-br ${p.tint} p-8 text-[#efe9d8] md:p-14`}>
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/[0.06] blur-3xl" aria-hidden="true" />
      <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: accent }}>
            {num(n)} · {label} · {p.sector}
          </p>
          <p className="mt-6 text-lg font-medium text-[#efe9d8]/80">{p.client}</p>
          <h2 id={titleId} className="mt-2 font-display text-4xl leading-[1.08] md:text-5xl text-balance">{p.title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#efe9d8]/75">{p.summary}</p>
          <div className="mt-8 text-[#efe9d8]/90"><Built items={p.built} tone="dark" /></div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            {p.links?.map((l, i) => (
              <Link key={l.href} href={l.href}
                className={i === 0
                  ? 'inline-flex items-center gap-2 rounded-full bg-[#efe9d8] px-6 py-3 font-semibold text-[#0b1322] transition hover:opacity-90'
                  : 'inline-flex items-center gap-2 font-semibold text-[#efe9d8]/85 underline-offset-4 hover:underline'}>
                {l.label} →
              </Link>
            ))}
            <ul className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <li key={t} className="rounded-full border border-[#efe9d8]/20 px-3.5 py-1 text-sm text-[#efe9d8]/80">{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <Visual p={p} />
      </div>
    </article>
  )
}

/** Alternating row: visual on one side, the story and results on the other. */
function ProjectRow({ p, n, flip }: { p: Project; n: number; flip: boolean }) {
  return (
    <article id={p.id} className="group grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={flip ? 'lg:order-2' : ''}><Visual p={p} /></div>
      <div className={flip ? 'lg:order-1' : ''}>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-a-accent">
          {num(n)} · {p.sector}{p.place ? ` · ${p.place}` : ''}
        </p>
        <p className="mt-5 text-lg font-medium text-a-muted">{p.client}</p>
        <h3 className="mt-1 font-display text-4xl leading-[1.08] text-a-ink md:text-[2.75rem] text-balance">{p.title}</h3>
        <p className="mt-5 text-lg leading-relaxed text-a-muted">{p.summary}</p>
        {p.results && <div className="mt-8 border-y border-a-line py-6"><Results results={p.results} /></div>}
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
        {p.alsoBuilt && (
          <a href={p.alsoBuilt.url} target="_blank" rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-a-ink underline-offset-4 hover:underline">
            {p.alsoBuilt.label}: {host(p.alsoBuilt.url)} <Arrow />
          </a>
        )}
      </div>
    </article>
  )
}

export default function WorkPage() {
  // Running numbers: our product, then AI client work, then platforms.
  const aiStart = 2
  const platformStart = aiStart + aiProjects.length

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
                AI that ships, <span className="italic text-a-brand">and pays for itself.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-a-muted md:text-xl">
                Our own offline AI platform, AI agents and automation that move our clients’ numbers, and the platforms
                around them, from the Indian Army to a college ERP.
              </p>
            </div>
            {headlineResults.length > 0 && (
              <dl className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-a-line bg-a-line sm:grid-cols-3">
                {headlineResults.map((r) => (
                  <div key={r.label} className="bg-a-card p-7">
                    <dt className="sr-only">{r.label}, {r.client}</dt>
                    <dd>
                      <span className="block font-display text-5xl leading-none tracking-tight text-a-ink md:text-6xl">{r.value}</span>
                      <span className="mt-3 block font-medium text-a-ink">{r.label}</span>
                      <span className="mt-1 block text-sm text-a-muted">{r.client}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Sectors">
              {sectors.map((s) => (
                <li key={s} className="rounded-full border border-a-line bg-a-card px-4 py-1.5 text-sm font-medium text-a-ink">{s}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── AI work ──────────────────────────────────────────────────────── */}
        <section aria-labelledby="ai-work-title" className="pb-24 md:pb-32">
          <div className="container mx-auto px-6">
            <div className="mb-12">
              <SectionTitle eyebrow="AI work" title={<span id="ai-work-title">AI products and agents, in production</span>} />
            </div>
            <FeatureCard p={guideMe} n={1} label="Our product" accent="#7dd3fc" titleId="guideme-title" />
            <div className="mt-24 space-y-24 md:mt-32 md:space-y-32">
              {aiProjects.map((p, i) => (
                <ProjectRow key={p.id} p={p} n={aiStart + i} flip={i % 2 === 1} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Platforms ────────────────────────────────────────────────────── */}
        <section aria-labelledby="platforms-title" className="border-t border-a-line pt-24 pb-24 md:pt-32 md:pb-32">
          <div className="container mx-auto px-6">
            <div className="mb-12">
              <SectionTitle eyebrow="Platforms" title={<span id="platforms-title">The platforms around the AI</span>} />
            </div>
            <FeatureCard p={featured} n={platformStart} label="Featured" accent="#d9bf6a" titleId="featured-title" />
            <div className="mt-24 space-y-24 md:mt-32 md:space-y-32">
              {projects.map((p, i) => (
                <ProjectRow key={p.id} p={p} n={platformStart + 1 + i} flip={i % 2 === 1} />
              ))}
            </div>
          </div>
        </section>

        {/* ── What we build ────────────────────────────────────────────────── */}
        <section className="bg-a-sunk py-24 md:py-28">
          <div className="container mx-auto px-6">
            <SectionTitle eyebrow="What we build" title="From an offline AI to a booking engine" />
            <ul className="mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-a-line bg-a-line sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: '🔌', title: 'Offline AI', text: 'Private AI on your own computers, with nothing sent to the cloud.' },
                { icon: '🤖', title: 'AI agents', text: 'Agents that track, coordinate and follow up, so your team does not have to.' },
                { icon: '⚡', title: 'Automation pipelines', text: 'Workflows that take the manual work out of enquiries and operations.' },
                { icon: '🧩', title: 'Platforms and ERPs', text: 'Booking engines, portals and ERPs that run the business around the AI.' },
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
                Your numbers could be <span className="italic">the next ones here.</span>
              </h2>
              <p className="relative mx-auto mt-6 max-w-xl text-lg opacity-70">
                Tell us what you want to automate or build. We will come back with how we would build it, how long it takes and what it costs.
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
