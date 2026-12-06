// Small presentational pieces shared by the Academy pages. Server components.

import Image from 'next/image'
import { initials, type Placement } from '@/data/placements.data'
import { levels, type Level } from '@/data/training.data'

const levelTone: Record<Level, string> = {
  1: 'bg-sky-100 text-sky-800 dark:bg-sky-400/10 dark:text-sky-300',
  2: 'bg-blue-100 text-blue-800 dark:bg-blue-400/10 dark:text-blue-300',
  3: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-400/10 dark:text-indigo-300',
  4: 'bg-violet-100 text-violet-800 dark:bg-violet-400/10 dark:text-violet-300',
}

export function LevelPill({ level, className = '' }: { level: Level; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${levelTone[level]} ${className}`}>
      <span className="font-bold">{levels[level].short}</span>
      {levels[level].label}
    </span>
  )
}

export function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-a-accent ${className}`}>
      <span className="h-px w-6 bg-a-accent/60" aria-hidden="true" />
      {children}
    </p>
  )
}

export function SectionTitle({ eyebrow, title, lead, center = false }: {
  eyebrow?: string
  title: React.ReactNode
  lead?: React.ReactNode
  center?: boolean
}) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <h2 className="font-display text-4xl md:text-5xl leading-[1.08] tracking-tight text-a-ink text-balance">{title}</h2>
      {lead && <p className="mt-5 text-lg leading-relaxed text-a-muted">{lead}</p>}
    </div>
  )
}

/** "Sample" tag on placeholder content (only ever rendered where samples are allowed). */
export function SampleTag({ className = '' }: { className?: string }) {
  return (
    <span className={`rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur ${className}`}>
      Sample
    </span>
  )
}

export function Check({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-5 w-5 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
    </svg>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-a-line border-y border-a-line">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-a-ink hover:text-a-brand transition-colors">
            {f.q}
            <span className="faq-chevron flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-a-line text-a-muted transition-transform duration-300" aria-hidden="true">
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 4v12M4 10h12" /></svg>
            </span>
          </summary>
          <p className="max-w-3xl pb-6 -mt-1 leading-relaxed text-a-muted">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

/** A learner's photo, or their initials on a soft tile when there is no photo yet. Fills its (relative) parent. */
export function LearnerPhoto({ p, sizes, priority = false, initialsClass = 'text-5xl', small = false }: {
  p: Placement
  sizes: string
  priority?: boolean
  initialsClass?: string
  /** Avatar-sized: solid tile and compact initials. */
  small?: boolean
}) {
  if (p.photo) {
    return <Image src={p.photo} alt={p.sample ? '' : p.name} fill priority={priority} sizes={sizes} className="object-cover" />
  }
  if (small) {
    return (
      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-a-brand-soft text-[11px] font-bold tracking-tight text-a-brand">
        {initials(p.name)}
      </span>
    )
  }
  return (
    <span aria-hidden="true"
      className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-a-brand-soft via-a-card to-a-accent-soft font-display text-a-brand ${initialsClass}`}>
      {initials(p.name)}
    </span>
  )
}
