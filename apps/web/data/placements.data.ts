// Placed learners, shown on the Academy pages (components/academy/PlacementWall.tsx, the hero and course pages).
//
// HOW TO ADD OR COMPLETE A PLACEMENT
//  - Publish only with the learner's written consent to show their name, photo, role, company and package.
//  - Only `name` and `packageLpa` are required. Everything else appears on the card once it is filled in:
//      photo     square image (min 400×400) in public/academy/learners/, e.g. '/academy/learners/gayatri-mali.jpg'
//                (without one, the card shows the learner's initials)
//      role      job title they were hired into, e.g. 'GenAI Engineer'
//      company   employer, as the learner agreed to show it
//      before    where they started, e.g. 'B.Tech CSE, 2024 graduate'
//      segment   adds them to a filter tab (Freshers, Career switchers, ...)
//      courseId  course id from data/training.data.ts; links the card to that course page
//      program   name of the programme they enrolled in, when it is not a catalogue course
//      quote     a sentence in their own words; shown in "In their words" on the Academy page
//  - Headline numbers (learners placed, highest package, companies) are computed from this list,
//    so they are always true for whatever is published.
//  - `sample: true` marks placeholder entries: shown in development and Vercel previews, never in production
//    (lib/samples.ts).

import { showSamples } from '@/lib/samples'

export type Segment = 'fresher' | 'switcher' | 'career-gap' | 'upskill'

export const segments: Record<Segment, { label: string; short: string }> = {
  fresher: { label: 'Freshers', short: 'Fresher' },
  switcher: { label: 'Career switchers', short: 'Switched careers' },
  'career-gap': { label: 'Back after a break', short: 'Back after a break' },
  upskill: { label: 'Upskilled & promoted', short: 'Levelled up' },
}

export interface Placement {
  id: string
  name: string
  /** Annual package in lakh rupees (LPA), e.g. 9.6. */
  packageLpa: number
  photo?: string
  role?: string
  company?: string
  before?: string
  segment?: Segment
  courseId?: string
  /** Programme they enrolled in, shown as "Enrolled in …" when there is no catalogue course (courseId). */
  program?: string
  quote?: string
  sample?: boolean
}

const FULL_STACK_GENAI = 'Full Stack GenAI'

export const placements: Placement[] = [
  { id: 'joseph-matthew', name: 'Joseph Matthew', program: FULL_STACK_GENAI, packageLpa: 12 },
  { id: 'gayatri-mali', name: 'Gayatri Mali', program: FULL_STACK_GENAI, packageLpa: 7.5 },
  { id: 'savitri-gaikwad', name: 'Savitri Gaikwad', program: FULL_STACK_GENAI, packageLpa: 5.5 },
  { id: 'nitin-bone', name: 'Nitin Bone', program: FULL_STACK_GENAI, packageLpa: 5 },
  { id: 'sahil-mulani', name: 'Sahil Mulani', program: FULL_STACK_GENAI, packageLpa: 3.5 },
]

/** Placements that may be shown on this deployment. */
export const visiblePlacements = (): Placement[] => placements.filter((p) => !p.sample || showSamples())

export const formatLpa = (lpa: number) => `₹${Number.isInteger(lpa) ? lpa : lpa.toFixed(1)} LPA`

/** "Gayatri Mali" → "GM". */
export const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase()

/** Headline numbers, computed from what is shown so they are never overstated. */
export function placementStats(list: Placement[]) {
  return {
    placed: list.length,
    highest: list.length ? Math.max(...list.map((p) => p.packageLpa)) : 0,
    companies: new Set(list.map((p) => p.company).filter(Boolean)).size,
  }
}

/** Placements for a course page: learners from that course first, then the rest. */
export function placementsFor(courseId: string, list: Placement[]): Placement[] {
  return [...list.filter((p) => p.courseId === courseId), ...list.filter((p) => p.courseId !== courseId)]
}
