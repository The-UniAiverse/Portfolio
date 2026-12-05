// Learner testimonials for the homepage "Learner stories" section (components/home/LearnerStories.tsx).
//
// HOW TO ADD A REAL STORY
//  - Get the learner's written consent to publish their name, photo, quote and outcome.
//  - Fill the fields below and set `draft: false` (or delete the line).
//  - Photo: put a square image (min 256×256) in public/images/learners/ and set `photo: '/images/learners/<file>.jpg'`.
//    Without a photo, initials are shown.
//  - `highlight` must be an exact phrase from `quote`; it gets the gold underline.
//
// Stories marked `draft: true` are SAMPLES: they show in local development and on Vercel previews only,
// never on the production site (lib/samples.ts).

import { showSamples } from '@/lib/samples'

export type Outcome =
  | { kind: 'hired'; role: string; company?: string } // new job after the training
  | { kind: 'promoted'; role: string; company?: string } // moved up where they already worked
  | { kind: 'upskilled'; role: string } // same job, new AI skills

export interface LearnerStory {
  id: string
  name: string
  photo?: string
  location?: string
  /** What they did before the training, e.g. "Final-year B.Tech student". */
  before: string
  /** Course id from data/training.data.ts; links to that course in the catalogue. */
  courseId: string
  /** Optional cohort label, e.g. "Cohort 3 · 2026". */
  cohort?: string
  outcome: Outcome
  quote: string
  highlight?: string
  /** Public profile that lets visitors verify the story (recommended). */
  linkedin?: string
  draft?: boolean
}

export const learnerStories: LearnerStory[] = [
  {
    id: 'sample-1',
    name: 'Priya S.',
    location: 'Pune',
    before: 'Final-year B.Tech student',
    courseId: 'genai-agentic-cohort',
    cohort: 'Cohort 2',
    outcome: { kind: 'hired', role: 'GenAI Engineer', company: 'a fintech startup' },
    quote:
      'I had done tutorials, but never shipped anything. In twelve weeks I built and deployed a RAG assistant with real evaluations. In my interview I opened the live demo and walked them through the trade-offs. That conversation got me the offer.',
    highlight: 'walked them through the trade-offs',
    draft: true,
  },
  {
    id: 'sample-2',
    name: 'Rohan M.',
    location: 'Bengaluru',
    before: 'Manual QA tester, 3 years',
    courseId: 'ai-evaluation',
    outcome: { kind: 'hired', role: 'AI Quality Engineer', company: 'a SaaS product company' },
    quote:
      'Testing LLMs felt like magic I could not measure. The course gave me a method: golden sets, LLM-as-judge, regression gates in CI. I went from clicking through test cases to owning the eval pipeline for an AI product.',
    highlight: 'owning the eval pipeline',
    draft: true,
  },
  {
    id: 'sample-3',
    name: 'Ananya K.',
    location: 'Mumbai',
    before: 'Data Analyst',
    courseId: 'genai-engineer',
    outcome: { kind: 'promoted', role: 'Lead, AI Analytics', company: 'her company' },
    quote:
      'I stopped writing the same reports by hand. I built an agent that drafts the weekly analysis, and my manager asked me to roll it out to the whole team. Six months later I am leading that team.',
    highlight: 'roll it out to the whole team',
    draft: true,
  },
  {
    id: 'sample-4',
    name: 'Arjun P.',
    location: 'Nagpur',
    before: 'Mechanical engineer',
    courseId: 'ai-engineer',
    outcome: { kind: 'hired', role: 'ML Engineer', company: 'a manufacturing analytics firm' },
    quote:
      'Switching fields at 27 was scary. The mentors were honest about the gaps in my profile and then helped me close them, one project at a time. My capstone on predictive maintenance is literally what my team now runs.',
    highlight: 'honest about the gaps in my profile',
    draft: true,
  },
]

/** Stories that may be shown: drafts only outside production (see lib/samples.ts). */
export const visibleLearnerStories = () => learnerStories.filter((s) => !s.draft || showSamples())
