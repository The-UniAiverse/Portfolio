import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import { offerings } from '@/data/offerings.data'

export const metadata: Metadata = {
  title: 'Services: AI Engineering, Consultancy & Mentorship | uniAiverse',
  description:
    'Three ways we help: we build AI products and full-stack applications, we advise on AI projects, and we train teams and mentor individuals.',
  keywords: 'AI engineering, AI product development, full-stack AI applications, AI consultancy, AI strategy, AI training, AI mentorship, AI courses',
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* hero */}
      <section className="relative overflow-hidden bg-deck pt-40 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <p className="kicker mb-4">Services</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.05] tracking-tight max-w-4xl">
              Three ways we help you <span className="bg-gradient-to-r from-amber-200 to-cyan-200 bg-clip-text text-transparent">put AI to work.</span>
            </h1>
            <p className="text-xl text-white/65 mt-6 max-w-2xl leading-relaxed">
              We build it, we advise on it, or we teach your people to do it themselves. Pick one, or combine them.
            </p>

            <nav aria-label="Our services" className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
              {offerings.map((o) => (
                <a key={o.id} href={`#${o.id}`}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-amber-300/50 hover:bg-white/[0.06] transition-all duration-300">
                  <span className="flex items-center justify-between mb-4">
                    <span className="font-mono text-sm text-amber-300">{o.number}</span>
                    <span className="text-2xl" aria-hidden="true">{o.icon}</span>
                  </span>
                  <span className="block text-2xl font-bold text-white mb-1">{o.title}</span>
                  <span className="block text-white/60 leading-snug">{o.tagline}</span>
                  <span className="block mt-4 text-sm font-semibold text-cyan-200 group-hover:text-amber-200 transition-colors">
                    See what&apos;s included <span aria-hidden="true">↓</span>
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* the three services */}
      {offerings.map((o, i) => (
        <section key={o.id} id={o.id} aria-labelledby={`${o.id}-title`}
          className={`py-24 scroll-mt-20 border-t border-white/5 ${i % 2 ? 'bg-secondary-light' : 'bg-secondary'}`}>
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-start">
              <div className="lg:sticky lg:top-28">
                <p className="font-mono text-amber-300 mb-4">{o.number} <span className="text-white/30">/ 0{offerings.length}</span></p>
                <h2 id={`${o.id}-title`} className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-4">
                  <span className="mr-3" aria-hidden="true">{o.icon}</span>{o.title}
                </h2>
                <p className="text-2xl text-white/85 font-medium leading-snug mb-5">{o.tagline}</p>
                <p className="text-lg text-white/60 leading-relaxed mb-6">{o.summary}</p>
                <p className="text-white/50 mb-8"><span className="font-mono text-xs uppercase tracking-[0.2em] text-white/40 mr-2">For</span>{o.forWho}</p>
                <Link href={o.cta.href}
                  className="inline-block bg-amber-300 text-slate-900 px-7 py-3.5 rounded-full font-bold hover:bg-amber-200 transition-all duration-300 hover:shadow-xl hover:shadow-amber-300/20">
                  {o.cta.label} →
                </Link>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45 mb-5">What we do</p>
                <ul className="divide-y divide-white/10 mb-10">
                  {o.includes.map((item) => (
                    <li key={item} className="flex items-start gap-4 py-4 text-lg text-white/85">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-cyan-300 shrink-0" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45 mb-4">Go deeper</p>
                <ul className="flex flex-wrap gap-2">
                  {o.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href}
                        className="inline-block rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 hover:text-white hover:border-amber-300/60 hover:bg-white/[0.05] transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* not sure */}
      <section className="py-16 bg-deck border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Not sure which one you need?</h2>
              <p className="text-white/60 text-lg">Take the free AI readiness audit, or tell us about your project and we will point you the right way.</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/tools/readiness-audit" className="rounded-full border border-white/25 px-6 py-3 font-semibold text-white hover:bg-white/10 transition-colors">Free readiness audit</Link>
              <a href="#contact" className="rounded-full bg-amber-300 px-6 py-3 font-bold text-slate-900 hover:bg-amber-200 transition-colors">Talk to us →</a>
            </div>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  )
}
