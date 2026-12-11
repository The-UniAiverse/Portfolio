import type { Metadata } from 'next'
import Link from 'next/link'
import LightShell from '@/components/LightShell'
import YouTubeEmbed from '@/components/YouTubeEmbed'
import { Eyebrow } from '@/components/academy/ui'
import { CHANNEL_URL, playlistUrl, videoSeries, videoThumb, type Video, type VideoSeries } from '@/data/demos.data'
import { getSeriesVideos } from '@/lib/youtube'

export const metadata: Metadata = {
  title: 'Demos: private and offline AI, running | uniAiverse',
  description:
    'Watch the AI we engineer running for real: Offline AI and Live Labs Pro, private agentic AI that works inside your own infrastructure. Plus short videos on AI in practice and the story of AI.',
}

// New videos in the YouTube playlists appear within the hour.
export const revalidate = 3600

function YouTubeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  )
}

function PlaylistLink({ s }: { s: VideoSeries }) {
  return (
    <a
      href={playlistUrl(s.playlistId)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-semibold text-a-brand hover:underline"
    >
      <YouTubeIcon />
      Full playlist on YouTube
    </a>
  )
}

function SeriesHeader({ s }: { s: VideoSeries }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Eyebrow className="mb-4">{s.eyebrow}</Eyebrow>
        <h2 className="font-display text-3xl leading-tight text-a-ink md:text-5xl">{s.title}</h2>
        <p className="mt-3 text-lg text-a-muted">{s.blurb}</p>
      </div>
      <PlaylistLink s={s} />
    </div>
  )
}

/** Product demos: each one large, alternating sides. */
function Products({ s, videos }: { s: VideoSeries; videos: Video[] }) {
  if (!videos.length) return null
  return (
    <section id={s.id} className="scroll-mt-24 pb-20 md:pb-28">
      <div className="container mx-auto px-6">
        <SeriesHeader s={s} />
        <div className="space-y-16 md:space-y-24">
          {videos.map((v, i) => (
            <article key={v.youtubeId} className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
              <div className={i % 2 ? 'lg:order-2' : ''}>
                <YouTubeEmbed youtubeId={v.youtubeId} title={v.title} thumb={videoThumb(v.youtubeId)} priority={i === 0} />
              </div>
              <div className={i % 2 ? 'lg:order-1' : ''}>
                <span className="font-mono text-sm text-a-muted">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-display text-3xl leading-tight text-a-ink md:text-4xl">{v.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-a-muted">{v.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/** A series of YouTube Shorts: vertical cards. */
function Shorts({ s, videos }: { s: VideoSeries; videos: Video[] }) {
  if (!videos.length) return null
  return (
    <section id={s.id} className="scroll-mt-24 border-t border-a-line py-20 md:py-28">
      <div className="container mx-auto px-6">
        <SeriesHeader s={s} />
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {videos.map((v) => (
            <article key={v.youtubeId}>
              <YouTubeEmbed youtubeId={v.youtubeId} title={v.title} thumb={videoThumb(v.youtubeId, 'short')} vertical />
              <h3 className="mt-4 text-sm font-semibold leading-snug text-a-ink sm:text-base">{v.title}</h3>
              <p className="mt-1.5 hidden text-sm leading-relaxed text-a-muted sm:block">{v.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default async function DemosPage() {
  const loaded = await Promise.all(videoSeries.map(async (s) => ({ s, videos: await getSeriesVideos(s) })))

  return (
    <LightShell cta={{ label: 'Book a live demo', href: '/#contact' }}>
      <main>
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden pt-32 pb-14 md:pt-40 md:pb-20">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-a-brand-soft blur-3xl opacity-70" aria-hidden="true" />
          <div className="container relative mx-auto px-6">
            <div className="max-w-4xl animate-rise-in">
              <Eyebrow className="mb-7">Demos</Eyebrow>
              <h1 className="font-display text-[2.9rem] leading-[1.02] tracking-tight text-a-ink sm:text-6xl xl:text-7xl text-balance">
                Don’t take our word for it. <span className="italic text-a-brand">Watch it run.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-a-muted md:text-xl">
                Private, agentic AI we have engineered, running end to end, including Offline AI that works inside your own
                infrastructure. Plus short videos on AI in practice and how it all began.
              </p>
              <div className="mt-9 flex flex-wrap gap-2">
                {videoSeries.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="rounded-full border border-a-line bg-a-card px-4 py-1.5 text-sm font-medium text-a-ink transition hover:border-a-ink/30">
                    {s.eyebrow}
                  </a>
                ))}
                <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#FF0000] px-4 py-1.5 text-sm font-semibold text-white transition hover:opacity-90">
                  <YouTubeIcon />
                  Subscribe
                </a>
              </div>
            </div>
          </div>
        </section>

        {loaded.map(({ s, videos }) =>
          s.format === 'short' ? <Shorts key={s.id} s={s} videos={videos} /> : <Products key={s.id} s={s} videos={videos} />
        )}

        {/* ── CTA ──────────────────────────────────────────────────────────── */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-a-ink px-8 py-16 text-center text-a-paper md:px-16 md:py-20">
              <div className="pointer-events-none absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-a-brand/30 blur-3xl" aria-hidden="true" />
              <p className="relative text-xs font-semibold uppercase tracking-[0.25em] opacity-60">Seen enough?</p>
              <h2 className="relative mx-auto mt-5 max-w-3xl font-display text-4xl leading-tight md:text-6xl text-balance">
                Let’s build yours, <span className="italic">online or off.</span>
              </h2>
              <div className="relative mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/#contact" className="rounded-full bg-a-paper px-7 py-4 font-semibold text-a-ink transition hover:opacity-90">
                  Book a live demo
                </Link>
                <Link href="/services/offline-ai" className="rounded-full border border-a-paper/25 px-7 py-4 font-semibold text-a-paper transition hover:border-a-paper/60">
                  About Offline AI
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </LightShell>
  )
}
