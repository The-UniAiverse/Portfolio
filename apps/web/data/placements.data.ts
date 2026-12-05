// Placed learners, shown on the Academy pages (components/academy/PlacementWall.tsx and the hero collage).
//
// EVERY ENTRY BELOW IS A SAMPLE. The photos are Unsplash stock portraits (public/academy/sample/CREDITS.md)
// and the names, roles, companies and packages are made up. Samples show in local development and on
// Vercel previews only, never on the production site (lib/samples.ts).
//
// HOW TO ADD A REAL PLACEMENT
//  - Get the learner's written consent to publish their name, photo, role, company and package.
//  - Put a square photo (min 400×400) in public/academy/learners/ and set `photo`.
//  - Set `sample: false` (or delete the line). Delete the sample entries as real ones arrive.
//  - Headline numbers (learners placed, highest package, companies) are computed from this list,
//    so they are always true for whatever is published.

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
  photo: string
  /** Where they started, in a few words. */
  before: string
  role: string
  company: string
  /** Annual package in lakh rupees (LPA), e.g. 9.6. */
  packageLpa: number
  segment: Segment
  /** Course id from data/training.data.ts. */
  courseId: string
  quote?: string
  sample?: boolean
}

export const placements: Placement[] = [
  {
    id: 'sample-01', name: 'Sneha R.', photo: '/academy/sample/learner-01.jpg',
    before: 'B.Tech CSE, 2024 graduate', role: 'GenAI Engineer', company: 'Fintech startup, Pune',
    packageLpa: 9.6, segment: 'fresher', courseId: 'genai-agentic-cohort',
    quote: 'My capstone became the project every interviewer asked about. I walked them through the architecture, the evals and the cost per query.',
    sample: true,
  },
  {
    id: 'sample-02', name: 'Imran A.', photo: '/academy/sample/learner-02.jpg',
    before: 'Java backend developer', role: 'Agentic AI Engineer', company: 'Product consultancy',
    packageLpa: 21, segment: 'upskill', courseId: 'agentic-ai-engineer',
    quote: 'I already knew how to write services. The course taught me how to make an agent behave like one: tools, memory, retries and tests.',
    sample: true,
  },
  {
    id: 'sample-03', name: 'Pooja K.', photo: '/academy/sample/learner-03.jpg',
    before: 'MCA, final semester', role: 'RAG Engineer', company: 'AI-first SaaS startup',
    packageLpa: 11, segment: 'fresher', courseId: 'advanced-rag',
    sample: true,
  },
  {
    id: 'sample-04', name: 'Karan V.', photo: '/academy/sample/learner-04.jpg',
    before: 'Manual QA tester', role: 'AI Engineer', company: 'Global IT services firm',
    packageLpa: 12, segment: 'switcher', courseId: 'ai-engineer',
    quote: 'Three years of testing other people’s code. Now I build the AI features and write the evals for them.',
    sample: true,
  },
  {
    id: 'sample-05', name: 'Meera J.', photo: '/academy/sample/learner-05.jpg',
    before: 'Business analyst', role: 'AI Product Owner', company: 'Enterprise software company',
    packageLpa: 16, segment: 'upskill', courseId: 'use-case-design',
    sample: true,
  },
  {
    id: 'sample-06', name: 'Vikram S.', photo: '/academy/sample/learner-06.jpg',
    before: 'Mechanical engineer', role: 'GenAI Developer', company: 'E-commerce platform',
    packageLpa: 10.5, segment: 'switcher', courseId: 'genai-engineer',
    sample: true,
  },
  {
    id: 'sample-07', name: 'Aisha N.', photo: '/academy/sample/learner-07.jpg',
    before: 'Two-year career break', role: 'AI Data Analyst', company: 'Healthtech scale-up',
    packageLpa: 8.2, segment: 'career-gap', courseId: 'data-foundations',
    quote: 'I was worried the gap would be the first question. It wasn’t. The portfolio was.',
    sample: true,
  },
  {
    id: 'sample-08', name: 'Aditya G.', photo: '/academy/sample/learner-08.jpg',
    before: 'DevOps engineer', role: 'MLOps Engineer', company: 'Cloud services company',
    packageLpa: 18.5, segment: 'upskill', courseId: 'mlops-llmops',
    sample: true,
  },
  {
    id: 'sample-09', name: 'Nisha P.', photo: '/academy/sample/learner-09.jpg',
    before: 'B.Com graduate in sales', role: 'AI Automation Specialist', company: 'D2C brand',
    packageLpa: 6.8, segment: 'switcher', courseId: 'build-your-own-ai-bot',
    sample: true,
  },
  {
    id: 'sample-10', name: 'Rahul D.', photo: '/academy/sample/learner-10.jpg',
    before: 'B.E. final-year student', role: 'Junior ML Engineer', company: 'SaaS product company',
    packageLpa: 7.8, segment: 'fresher', courseId: 'genai-agentic-cohort',
    sample: true,
  },
]

/** Placements that may be shown on this deployment. */
export const visiblePlacements = (): Placement[] => placements.filter((p) => !p.sample || showSamples())

export const formatLpa = (lpa: number) => `₹${Number.isInteger(lpa) ? lpa : lpa.toFixed(1)} LPA`

/** Headline numbers, computed from what is shown so they are never overstated. */
export function placementStats(list: Placement[]) {
  return {
    placed: list.length,
    highest: list.length ? Math.max(...list.map((p) => p.packageLpa)) : 0,
    companies: new Set(list.map((p) => p.company)).size,
  }
}

/** Placements for a course page: same course first, then the rest. */
export function placementsFor(courseId: string, list: Placement[]): Placement[] {
  return [...list.filter((p) => p.courseId === courseId), ...list.filter((p) => p.courseId !== courseId)]
}
