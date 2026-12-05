'use client'

import { useState } from 'react'
import Link from 'next/link'
import { allCourses, courseHref, levels, tracks, type Level } from '@/data/training.data'
import { LevelPill } from './ui'

type For = 'all' | 'me' | 'team'

const chip = (active: boolean) =>
  `shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${active ? 'border-a-ink bg-a-ink text-a-paper' : 'border-a-line bg-a-card text-a-muted hover:border-a-ink/30 hover:text-a-ink'}`

/** Searchable, filterable course grid for the Academy home page. */
export default function CourseExplorer() {
  const [audience, setAudience] = useState<For>('all')
  const [track, setTrack] = useState<string>('all')
  const [level, setLevel] = useState<Level | 0>(0)
  const [query, setQuery] = useState('')

  const visibleTracks = tracks.filter((t) => (audience === 'me' ? t.individual : audience === 'team' ? !t.individual : true))

  const q = query.trim().toLowerCase()
  const courses = allCourses.filter((c) =>
      (audience === 'all' || (audience === 'me') === !!c.track.individual) &&
      (track === 'all' || c.track.id === track) &&
      (!level || c.level === level) &&
      (!q || `${c.title} ${c.detail ?? ''} ${c.track.label} ${c.track.audience}`.toLowerCase().includes(q)))

  const reset = () => { setAudience('all'); setTrack('all'); setLevel(0); setQuery('') }
  const filtered = audience !== 'all' || track !== 'all' || level !== 0 || query !== ''

  return (
    <div>
      {/* Controls */}
      <div className="rounded-3xl border border-a-line bg-a-card p-4 md:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div role="group" aria-label="Who is it for?" className="grid grid-cols-3 gap-1 rounded-xl bg-a-sunk p-1 lg:w-[22rem] shrink-0">
            {([['all', 'All courses'], ['me', 'For me'], ['team', 'For my team']] as [For, string][]).map(([id, label]) => (
              <button key={id} type="button" aria-pressed={audience === id}
                onClick={() => { setAudience(id); setTrack('all') }}
                className={`rounded-lg py-2 text-sm font-semibold transition ${audience === id ? 'bg-a-card text-a-ink shadow-sm ring-1 ring-a-line' : 'text-a-muted hover:text-a-ink'}`}>
                {label}
              </button>
            ))}
          </div>
          <label className="relative flex-1">
            <span className="sr-only">Search courses</span>
            <svg viewBox="0 0 20 20" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-a-muted" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="9" cy="9" r="6" /><path d="M14 14l4 4" /></svg>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search: RAG, agents, governance, sales…"
              className="w-full rounded-xl border border-a-line bg-a-paper py-2.5 pl-11 pr-4 text-[15px] text-a-ink placeholder:text-a-muted/70 outline-none transition focus:border-a-brand focus:ring-4 focus:ring-a-brand/15" />
          </label>
          <div role="group" aria-label="Level" className="no-scrollbar flex gap-1.5 overflow-x-auto">
            {([0, 1, 2, 3, 4] as (Level | 0)[]).map((l) => (
              <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} className={chip(level === l)}
                title={l ? levels[l].label : 'Any level'}>
                {l ? levels[l].short : 'Any level'}
              </button>
            ))}
          </div>
        </div>
        {visibleTracks.length > 1 && (
          <div role="group" aria-label="Track" className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto border-t border-a-line pt-4">
            <button type="button" aria-pressed={track === 'all'} onClick={() => setTrack('all')} className={chip(track === 'all')}>All tracks</button>
            {visibleTracks.map((t) => (
              <button key={t.id} type="button" aria-pressed={track === t.id} onClick={() => setTrack(t.id)} className={chip(track === t.id)}>
                <span aria-hidden="true">{t.icon}</span> {t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 mb-4 flex items-center justify-between text-sm text-a-muted" aria-live="polite">
        <span><span className="font-semibold text-a-ink">{courses.length}</span> {courses.length === 1 ? 'course' : 'courses'}</span>
        {filtered && <button type="button" onClick={reset} className="font-semibold text-a-brand hover:underline underline-offset-4">Clear filters</button>}
      </div>

      {courses.length ? (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <li key={c.id}>
              <Link href={courseHref(c.id)}
                className="group flex h-full flex-col rounded-3xl border border-a-line bg-a-card p-6 transition duration-300 hover:-translate-y-1 hover:border-a-ink/20 hover:shadow-[0_30px_60px_-34px_rgba(23,24,28,0.4)]">
                <div className="flex items-start justify-between gap-3">
                  <span className="text-sm font-medium text-a-muted"><span aria-hidden="true">{c.track.icon}</span> {c.track.label}</span>
                  <LevelPill level={c.level} />
                </div>
                <p className="mt-5 font-display text-2xl leading-tight text-a-ink text-balance">{c.title}</p>
                {c.detail && <p className="mt-2 text-sm text-a-muted">{c.detail}</p>}
                <div className="mt-auto flex items-center justify-between pt-6">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-a-ink">
                    <svg viewBox="0 0 20 20" className="h-4 w-4 text-a-muted" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7.5" /><path d="M10 6v4l2.5 2.5" strokeLinecap="round" /></svg>
                    {c.duration}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-a-line text-a-ink transition group-hover:border-a-ink group-hover:bg-a-ink group-hover:text-a-paper" aria-hidden="true">
                    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 10h10M11 6l4 4-4 4" /></svg>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-3xl border border-dashed border-a-line p-12 text-center">
          <p className="font-display text-2xl text-a-ink">No course matches that yet.</p>
          <p className="mt-2 text-a-muted">Try another level or track, or tell us what you need and we will design it.</p>
          <button type="button" onClick={reset} className="mt-5 rounded-full bg-a-ink px-5 py-2.5 text-sm font-semibold text-a-paper">Show all courses</button>
        </div>
      )}
    </div>
  )
}
