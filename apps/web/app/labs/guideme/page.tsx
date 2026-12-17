import type { Metadata } from 'next'
import Link from 'next/link'
import LightShell from '@/components/LightShell'
import YouTubeEmbed from '@/components/YouTubeEmbed'
import PrototypeBadge from '@/components/labs/PrototypeBadge'
import { Reveal } from '@/components/Motion'
import { SectionTitle } from '@/components/academy/ui'
import { guideMe, guideMeFiles, PROTOTYPE_NOTE } from '@/data/labs.data'
import { videoThumb } from '@/data/demos.data'

export const metadata: Metadata = {
  title: 'GuideMe: private offline AI for every document (prototype) | uniAiverse Labs',
  description:
    'GuideMe is a uniAiverse Labs prototype: a private AI in your browser that reads Word, PDF, Excel, audio, video and more, answers with sources, scores and steps, and runs on your own computer with the cloud locked.',
}

const g = guideMe

export default function GuideMePage() {
  return (
    <LightShell cta={{ label: 'Talk to us', href: '/#contact' }}>
      <main>
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden pt-32 pb-14 md:pt-40 md:pb-20">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-a-brand-soft blur-3xl opacity-70" aria-hidden="true" />
          <div className="container relative mx-auto px-6">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-a-muted">
              <Link href="/labs" className="hover:text-a-ink">Labs</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-a-ink">{g.name}</span>
            </nav>
            <div className="max-w-4xl animate-rise-in">
              <div className="flex flex-wrap items-center gap-3">
                <PrototypeBadge />
                <span className="text-sm font-medium text-a-muted">{g.name} {g.version}</span>
              </div>
              <h1 className="mt-6 font-display text-[2.7rem] leading-[1.04] tracking-tight text-a-ink sm:text-6xl xl:text-7xl text-balance">
                {g.tagline}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-a-muted md:text-xl">{g.summary}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#demo" className="rounded-full bg-a-ink px-7 py-4 text-center font-semibold text-a-paper transition hover:bg-a-brand hover:text-a-on-brand">
                  Watch the demo
                </a>
                <Link href="/services/offline-ai" className="rounded-full border border-a-line bg-a-card px-7 py-4 text-center font-semibold text-a-ink transition hover:border-a-ink/30">
                  Build one for your organisation
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Prototype note ───────────────────────────────────────────────── */}
        <section className="pb-14">
          <div className="container mx-auto px-6">
            <p className="max-w-3xl rounded-2xl border border-a-accent/30 bg-a-accent-soft px-6 py-4 leading-relaxed text-a-ink">
              <span className="font-semibold">This is a prototype.</span> {PROTOTYPE_NOTE}
            </p>
          </div>
        </section>

        {/* ── Demo ─────────────────────────────────────────────────────────── */}
        <section id="demo" aria-label="Demo video" className="scroll-mt-24 pb-24 md:pb-28">
          <div className="container mx-auto px-6">
            <Reveal className="mx-auto max-w-5xl">
              <YouTubeEmbed youtubeId={g.video.youtubeId} title={g.video.title} thumb={videoThumb(g.video.youtubeId)} priority />
            </Reveal>
          </div>
        </section>

        {/* ── What it does ─────────────────────────────────────────────────── */}
        <section aria-labelledby="features-title" className="bg-a-sunk py-24 md:py-28">
          <div className="container mx-auto px-6">
            <SectionTitle eyebrow="What it does" title={<span id="features-title">Ask your documents. Check every answer.</span>} />
            <ul className="mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-a-line bg-a-line sm:grid-cols-2 lg:grid-cols-4">
              {g.features.map((f, i) => (
                <li key={f.title} className="bg-a-card">
                  <Reveal delay={i * 100} className="h-full p-7">
                    <span className="font-display text-3xl text-a-brand">{String(i + 1).padStart(2, '0')}</span>
                    <p className="mt-4 text-lg font-semibold text-a-ink">{f.title}</p>
                    <p className="mt-1.5 leading-relaxed text-a-muted">{f.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Files and platforms ──────────────────────────────────────────── */}
        <section className="py-24 md:py-28">
          <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-2">
            <Reveal>
              <SectionTitle eyebrow="Reads" title="Your files, as they are" />
              <ul className="mt-8 flex flex-wrap gap-2">
                {guideMeFiles.map((f) => (
                  <li key={f} className="rounded-full border border-a-line bg-a-card px-4 py-1.5 text-sm font-medium text-a-ink">{f}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120}>
              <SectionTitle eyebrow="Runs on" title="Your own computer" />
              <ul className="mt-8 flex flex-wrap gap-2">
                {['macOS', 'Windows', 'Linux'].map((os) => (
                  <li key={os} className="rounded-full border border-a-line bg-a-card px-4 py-1.5 text-sm font-medium text-a-ink">{os}</li>
                ))}
              </ul>
              <p className="mt-6 leading-relaxed text-a-muted">It runs in the browser on your machine. The cloud stays locked unless you deliberately open it.</p>
            </Reveal>
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <section className="pb-24 md:pb-32">
          <div className="container mx-auto px-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2.5rem] bg-a-ink px-8 py-16 text-center text-a-paper md:px-16 md:py-20">
                <div className="pointer-events-none absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-a-brand/30 blur-3xl" aria-hidden="true" />
                <h2 className="relative mx-auto max-w-3xl font-display text-4xl leading-tight md:text-6xl text-balance">
                  Want private AI like this <span className="italic">on your own data?</span>
                </h2>
                <p className="relative mx-auto mt-6 max-w-xl text-lg opacity-70">
                  We engineer offline and private AI for organisations, on your servers and with your access rules.
                </p>
                <div className="relative mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/#contact" className="rounded-full bg-a-paper px-7 py-4 font-semibold text-a-ink transition hover:opacity-90">Talk to us</Link>
                  <Link href="/labs" className="rounded-full border border-a-paper/25 px-7 py-4 font-semibold text-a-paper transition hover:border-a-paper/60">Back to Labs</Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </LightShell>
  )
}
