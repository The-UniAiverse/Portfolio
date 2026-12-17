import type { Metadata } from 'next'
import Link from 'next/link'
import LightShell from '@/components/LightShell'
import YouTubeEmbed from '@/components/YouTubeEmbed'
import { Reveal } from '@/components/Motion'
import PrototypeBadge from '@/components/labs/PrototypeBadge'
import { Check, Eyebrow, SectionTitle } from '@/components/academy/ui'
import { prototypes, PROTOTYPE_NOTE, type Prototype } from '@/data/labs.data'
import { tools } from '@/data/tools.data'
import { videoThumb } from '@/data/demos.data'

export const metadata: Metadata = {
  title: 'Labs: AI prototypes and free tools | uniAiverse',
  description:
    'uniAiverse Labs: in-house AI prototypes such as GuideMe, private offline AI for every document, and Live Labs Pro, with their demos. Plus free AI tools you can use today.',
}

function PrototypeRow({ p, flip, first }: { p: Prototype; flip: boolean; first: boolean }) {
  return (
    <Reveal>
      <article id={p.id} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div className={flip ? 'lg:order-2' : ''}>
          <YouTubeEmbed youtubeId={p.video.youtubeId} title={p.video.title} thumb={videoThumb(p.video.youtubeId)} priority={first} />
        </div>
        <div className={flip ? 'lg:order-1' : ''}>
          <PrototypeBadge />
          <p className="mt-5 text-lg font-medium text-a-muted">{p.name}{p.version ? ` ${p.version}` : ''}</p>
          <h3 className="mt-1 font-display text-4xl leading-[1.08] text-a-ink md:text-[2.6rem] text-balance">{p.tagline}</h3>
          <p className="mt-5 text-lg leading-relaxed text-a-muted">{p.summary}</p>
          <ul className="mt-7 space-y-2.5 text-a-ink">
            {p.features.map((f) => (
              <li key={f.title} className="flex items-start gap-3">
                <Check className="text-a-success" />
                <span><span className="font-semibold">{f.title}.</span> <span className="text-a-muted">{f.text}</span></span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            {p.page && (
              <Link href={p.page} className="rounded-full bg-a-ink px-6 py-3 font-semibold text-a-paper transition hover:bg-a-brand hover:text-a-on-brand">
                Explore {p.name} →
              </Link>
            )}
            <Link href="/services/offline-ai" className="font-semibold text-a-ink underline-offset-4 hover:underline">
              Want this built on your data?
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function LabsPage() {
  return (
    <LightShell cta={{ label: 'Talk to us', href: '/#contact' }}>
      <main>
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-a-brand-soft blur-3xl opacity-70" aria-hidden="true" />
          <div className="container relative mx-auto px-6">
            <div className="max-w-4xl animate-rise-in">
              <Eyebrow className="mb-7">uniAiverse Labs</Eyebrow>
              <h1 className="font-display text-[2.9rem] leading-[1.02] tracking-tight text-a-ink sm:text-6xl xl:text-7xl text-balance">
                What we are building <span className="italic text-a-brand">next.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-a-muted md:text-xl">
                Prototypes our engineers build in-house to prove what AI can do, shown running in their demos. Plus free tools
                you can use today.
              </p>
              <div className="mt-9 flex flex-wrap gap-2">
                <a href="#prototypes" className="rounded-full border border-a-line bg-a-card px-4 py-1.5 text-sm font-medium text-a-ink transition hover:border-a-ink/30">Prototypes</a>
                <a href="#tools" className="rounded-full border border-a-line bg-a-card px-4 py-1.5 text-sm font-medium text-a-ink transition hover:border-a-ink/30">Free tools</a>
                <Link href="/videos" className="rounded-full border border-a-line bg-a-card px-4 py-1.5 text-sm font-medium text-a-ink transition hover:border-a-ink/30">Videos</Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Prototypes ───────────────────────────────────────────────────── */}
        <section id="prototypes" aria-labelledby="prototypes-title" className="scroll-mt-24 pb-24 md:pb-32">
          <div className="container mx-auto px-6">
            <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionTitle eyebrow="Prototypes" title={<span id="prototypes-title">Built in-house, shown running</span>} />
              <p className="max-w-md rounded-2xl border border-a-line bg-a-card p-5 text-sm leading-relaxed text-a-muted">
                <PrototypeBadge className="mb-3" />
                <span className="block">{PROTOTYPE_NOTE}</span>
              </p>
            </div>
            <div className="space-y-24 md:space-y-32">
              {prototypes.map((p, i) => (
                <PrototypeRow key={p.id} p={p} flip={i % 2 === 1} first={i === 0} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Free tools ───────────────────────────────────────────────────── */}
        <section id="tools" aria-labelledby="tools-title" className="scroll-mt-24 bg-a-sunk py-24 md:py-28">
          <div className="container mx-auto px-6">
            <SectionTitle eyebrow="Free tools" title={<span id="tools-title">Tools you can try today</span>}
              lead="The same tools our consultants use, free to try. Sign in to save your results." />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2">
              {tools.map((t, i) => (
                <li key={t.slug}>
                  <Reveal delay={(i % 2) * 120} className="h-full">
                    <Link href={`/tools/${t.slug}`}
                      className="group flex h-full flex-col rounded-3xl border border-a-line bg-a-card p-7 transition duration-300 hover:-translate-y-1 hover:border-a-ink/20 hover:shadow-[0_30px_60px_-34px_rgba(23,24,28,0.4)]">
                      <span className="text-3xl" aria-hidden="true">{t.icon}</span>
                      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-a-accent">{t.subtitle}</p>
                      <h3 className="mt-2 text-2xl font-semibold text-a-ink">{t.title}</h3>
                      <p className="mt-2 flex-1 leading-relaxed text-a-muted">{t.description}</p>
                      <span className="mt-6 font-semibold text-a-ink">Open tool <span className="inline-block transition group-hover:translate-x-1">→</span></span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto px-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2.5rem] bg-a-ink px-8 py-16 text-center text-a-paper md:px-16 md:py-20">
                <div className="pointer-events-none absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-a-brand/30 blur-3xl" aria-hidden="true" />
                <p className="relative text-xs font-semibold uppercase tracking-[0.25em] opacity-60">Like what you see?</p>
                <h2 className="relative mx-auto mt-5 max-w-3xl font-display text-4xl leading-tight md:text-6xl text-balance">
                  We can build one <span className="italic">for your organisation.</span>
                </h2>
                <p className="relative mx-auto mt-6 max-w-xl text-lg opacity-70">
                  Private AI on your own servers and data, online or fully offline, engineered and handed over by our team.
                </p>
                <div className="relative mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/#contact" className="rounded-full bg-a-paper px-7 py-4 font-semibold text-a-ink transition hover:opacity-90">
                    Talk to us
                  </Link>
                  <Link href="/services/offline-ai" className="rounded-full border border-a-paper/25 px-7 py-4 font-semibold text-a-paper transition hover:border-a-paper/60">
                    Our Offline AI service
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </LightShell>
  )
}
