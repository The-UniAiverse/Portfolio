import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import ServiceHero from '@/components/ServiceHero'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import YouTubeEmbed from '@/components/YouTubeEmbed'
import { offlineAI } from '@/data/offline-ai.data'
import OfflineDiagram from '@/components/OfflineDiagram'
import { videoSeries, videoThumb } from '@/data/demos.data'
import { getSeriesVideos } from '@/lib/youtube'

export const metadata: Metadata = {
  title: 'Offline AI: private, on-premise and on-device AI | uniAiverse',
  description:
    'We engineer AI that runs entirely on your own hardware: private LLM assistants, offline document Q&A, on-device vision and speech, and air-gapped deployments. No cloud, no internet, no data leaving your premises.',
}

// The product demos playlist (Offline AI first); new videos appear within the hour.
export const revalidate = 3600

export default async function OfflineAIPage() {
  const offlineDemos = await getSeriesVideos(videoSeries[0])
  return (
    <main className="min-h-screen">
      <Header />

      <ServiceHero
        icon="🔌"
        subtitle="Offline AI"
        title="Offline AI, engineered for your premises"
        description={offlineAI.lead}
        gradient="bg-gradient-to-br from-slate-950 via-emerald-950 to-teal-800"
      />

      <section id="details" className="bg-secondary py-20">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16 text-center">
              <h2 className="mb-6 text-4xl font-bold text-primary-dark">{offlineAI.title}</h2>
              <p className="mx-auto max-w-3xl text-xl text-primary-dark/80">{offlineAI.forWho}</p>
            </div>

            <div className="mx-auto mb-20 max-w-2xl rounded-3xl bg-deck p-6 text-secondary sm:p-10">
              <OfflineDiagram />
            </div>

            {/* What we build */}
            <div className="mb-20 grid grid-cols-1 gap-8 md:grid-cols-2">
              {offlineAI.capabilities.map((c) => (
                <div key={c.title} className="rounded-2xl bg-secondary-light p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                  <div className="mb-4 text-4xl" aria-hidden="true">{c.icon}</div>
                  <h3 className="mb-3 text-2xl font-bold text-primary-dark">{c.title}</h3>
                  <p className="leading-relaxed text-primary-dark/70">{c.description}</p>
                </div>
              ))}
            </div>

            {/* Demos, once there are any */}
            {offlineDemos.length > 0 && (
              <div className="mb-20">
                <h2 className="mb-8 text-center text-4xl font-bold text-primary-dark">See it running</h2>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  {offlineDemos.slice(0, 2).map((d) => (
                    <figure key={d.youtubeId}>
                      <YouTubeEmbed youtubeId={d.youtubeId} title={d.title} thumb={videoThumb(d.youtubeId)} />
                      <figcaption className="mt-4">
                        <span className="block font-semibold text-primary-dark">{d.title}</span>
                        <span className="mt-1 block text-primary-dark/70">{d.summary}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <p className="mt-8 text-center">
                  <Link href="/labs/guideme" className="font-semibold text-primary hover:text-primary-light">See GuideMe in Labs →</Link>
                </p>
              </div>
            )}

            {/* How it runs */}
            <div className="mb-20">
              <h2 className="mb-10 text-center text-4xl font-bold text-primary-dark">How a project runs</h2>
              <ol className="grid grid-cols-1 gap-6 md:grid-cols-4">
                {offlineAI.steps.map((s, i) => (
                  <li key={s.title} className="rounded-2xl border border-primary/15 bg-secondary-light p-6">
                    <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-2 text-xl font-bold text-primary-dark">{s.title}</h3>
                    <p className="mt-2 text-primary-dark/70">{s.description}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Technologies */}
            <div className="mb-20">
              <h2 className="mb-8 text-center text-4xl font-bold text-primary-dark">What we build with</h2>
              <div className="flex flex-wrap justify-center gap-3">
                {offlineAI.technologies.map((t) => (
                  <span key={t} className="cursor-default rounded-full bg-primary px-5 py-2.5 font-semibold text-secondary">{t}</span>
                ))}
              </div>
            </div>

            {/* Why */}
            <div className="rounded-3xl bg-gradient-blue p-10 shadow-2xl md:p-12">
              <h2 className="mb-8 text-center text-4xl font-bold text-secondary">Why run AI offline?</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {offlineAI.reasons.map((r) => (
                  <div key={r.title} className="text-center">
                    <h3 className="mb-2 text-xl font-bold text-secondary">{r.title}</h3>
                    <p className="text-secondary/80">{r.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  )
}
