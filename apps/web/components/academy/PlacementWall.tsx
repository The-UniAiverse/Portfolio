'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { formatLpa, segments, type Placement, type Segment } from '@/data/placements.data'
import { courseHref, findCourse } from '@/data/training.data'
import { LearnerPhoto, SampleTag } from './ui'

export function PlacementCard({ p, priority = false }: { p: Placement; priority?: boolean }) {
  const course = p.courseId ? findCourse(p.courseId) : undefined
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-a-line bg-a-card transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(23,24,28,0.35)]">
      <div className="relative aspect-[4/4.2] overflow-hidden bg-a-sunk">
        <div className="absolute inset-0 transition duration-700 group-hover:scale-[1.04]">
          <LearnerPhoto p={p} priority={priority} sizes="(min-width: 1280px) 290px, (min-width: 768px) 33vw, 50vw" initialsClass="text-6xl md:text-7xl" />
        </div>
        {p.photo && <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" aria-hidden="true" />}
        {p.sample && <SampleTag className="absolute right-3 top-3" />}
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-bold text-emerald-700 shadow-lg">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          {formatLpa(p.packageLpa)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-display text-xl text-a-ink">{p.name}</p>
        {p.before && <p className="mt-0.5 text-sm text-a-muted">{p.before}</p>}
        <div className="mt-4 mb-5 flex items-start gap-2.5">
          <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-a-success-soft text-a-success" aria-hidden="true">
            <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l3 3 6-7" /></svg>
          </span>
          {p.role ? (
            <p className="leading-snug">
              <span className="block font-semibold text-a-ink">{p.role}</span>
              {p.company && <span className="block text-sm text-a-muted">{p.company}</span>}
            </p>
          ) : (
            <p className="leading-snug">
              <span className="block font-semibold text-a-ink">Placed</span>
              {!p.program && <span className="block text-sm text-a-muted">after training with us</span>}
            </p>
          )}
        </div>
        {course ? (
          <Link href={courseHref(course.id)} className="mt-auto pt-5 text-sm font-medium text-a-muted hover:text-a-brand transition-colors">
            Enrolled in <span className="font-semibold text-a-ink group-hover:text-a-brand underline decoration-a-line underline-offset-4">{course.title}</span>
          </Link>
        ) : p.program ? (
          <p className="mt-auto flex items-center gap-2 border-t border-a-line pt-4 text-sm text-a-muted">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-a-brand-soft text-a-brand" aria-hidden="true">
              <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 7.5L10 4l8 3.5-8 3.5-8-3.5z" /><path d="M5.5 9v3.5c0 1 2 2.5 4.5 2.5s4.5-1.5 4.5-2.5V9" /></svg>
            </span>
            <span>Enrolled in <span className="font-semibold text-a-ink">{p.program}</span></span>
          </p>
        ) : null}
      </div>
    </article>
  )
}

/** Filterable grid of placed learners. Renders nothing when there are none to show. */
export default function PlacementWall({ placements, initial = 8 }: { placements: Placement[]; initial?: number }) {
  const present = useMemo(() => (Object.keys(segments) as Segment[]).filter((s) => placements.some((p) => p.segment === s)), [placements])
  const [segment, setSegment] = useState<Segment | 'all'>('all')
  const [expanded, setExpanded] = useState(false)

  if (!placements.length) return null
  const list = segment === 'all' ? placements : placements.filter((p) => p.segment === segment)
  const shown = expanded ? list : list.slice(0, initial)

  return (
    <div>
      {present.length > 0 && <div role="group" aria-label="Filter placed learners" className="no-scrollbar -mx-6 mb-8 flex gap-2 overflow-x-auto px-6">
        {(['all', ...present] as (Segment | 'all')[]).map((s) => {
          const active = segment === s
          const count = s === 'all' ? placements.length : placements.filter((p) => p.segment === s).length
          return (
            <button key={s} type="button" aria-pressed={active}
              onClick={() => { setSegment(s); setExpanded(false) }}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition ${active ? 'border-a-ink bg-a-ink text-a-paper' : 'border-a-line bg-a-card text-a-muted hover:border-a-ink/30 hover:text-a-ink'}`}>
              {s === 'all' ? 'Everyone' : segments[s].label}
              <span className={`ml-2 text-xs ${active ? 'opacity-70' : 'opacity-60'}`}>{count}</span>
            </button>
          )
        })}
      </div>}

      <div className={`grid grid-cols-2 gap-3 sm:gap-5 ${shown.length % 5 === 0 ? 'md:grid-cols-3 lg:grid-cols-5' : 'md:grid-cols-3 xl:grid-cols-4'}`}>
        {shown.map((p, i) => <PlacementCard key={p.id} p={p} priority={i < 2} />)}
      </div>

      {list.length > initial && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setExpanded(!expanded)}
            className="rounded-full border border-a-line bg-a-card px-6 py-3 text-sm font-semibold text-a-ink transition hover:border-a-ink/30">
            {expanded ? 'Show fewer' : `Show all ${list.length} learners`}
          </button>
        </div>
      )}
    </div>
  )
}
