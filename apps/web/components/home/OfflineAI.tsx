import Link from 'next/link'
import { offlineAI } from '@/data/offline-ai.data'
import YouTubeEmbed from '@/components/YouTubeEmbed'
import { OFFLINE_AI_VIDEO, videoThumb } from '@/data/demos.data'

/** Homepage: we engineer AI that runs fully offline, on the client's own hardware. */
export default function OfflineAI() {
  return (
    <section id="offline-ai" className="relative overflow-hidden bg-deck py-24 text-secondary">
      <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" aria-hidden="true" />
      <div className="container relative mx-auto px-6">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="kicker mb-4">{offlineAI.kicker}</p>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">{offlineAI.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-secondary/80">{offlineAI.lead}</p>
            <p className="mt-4 text-secondary/60">{offlineAI.forWho}</p>

            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {offlineAI.reasons.map((r) => (
                <li key={r.title} className="flex gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.58l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" /></svg>
                  </span>
                  <span>
                    <span className="block font-semibold">{r.title}</span>
                    <span className="block text-sm text-secondary/60">{r.description}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/services/offline-ai" className="rounded-full bg-amber-300 px-7 py-3.5 font-bold text-slate-900 transition-colors duration-300 hover:bg-amber-200">
                Explore Offline AI →
              </Link>
              <Link href="/labs/guideme" className="rounded-full border border-secondary/30 px-7 py-3.5 font-semibold transition-colors duration-300 hover:bg-white/10">
                See GuideMe in Labs
              </Link>
            </div>
          </div>

          <figure>
            <div className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-2 shadow-2xl shadow-emerald-500/10">
              <YouTubeEmbed youtubeId={OFFLINE_AI_VIDEO.youtubeId} title={OFFLINE_AI_VIDEO.title} thumb={videoThumb(OFFLINE_AI_VIDEO.youtubeId)} />
            </div>
            <figcaption className="mt-4 flex items-start gap-3 text-sm text-secondary/65">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
              <span><span className="font-semibold text-secondary">Watch: {OFFLINE_AI_VIDEO.title}.</span> Our private agentic AI, running inside the organisation&apos;s own infrastructure.</span>
            </figcaption>
          </figure>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offlineAI.capabilities.map((c) => (
            <div key={c.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:bg-white/[0.07]">
              <span className="text-3xl" aria-hidden="true">{c.icon}</span>
              <h3 className="mt-4 text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary/65">{c.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
