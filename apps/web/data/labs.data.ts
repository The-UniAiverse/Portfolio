// Labs: in-house prototypes (proofs of concept) and free tools. Shown at /labs and /labs/guideme.
// These are prototypes, not products for sale: never add prices, licences, customers or availability here.
// What we sell is the engineering: building systems like these for clients (see /services/offline-ai).

export interface Prototype {
  id: string
  name: string
  version?: string
  /** One line: what it is. */
  tagline: string
  summary: string
  features: { title: string; text: string }[]
  /** Demo video on YouTube (playlist "AI products & live demos", data/demos.data.ts). */
  video: { youtubeId: string; title: string }
  /** Its own page, when it has one. */
  page?: string
}

export const PROTOTYPE_NOTE =
  'A working prototype built by our team. We use it to show what private, offline AI can do, and we build systems like it for clients.'

export const guideMe: Prototype = {
  id: 'guideme',
  name: 'GuideMe',
  version: '6.1',
  tagline: 'Private AI for every document, in every Indian language',
  summary:
    'A private AI platform in your browser. Add your files, ask questions, analyse data and run multi-step tasks. Everything runs on your own computer (macOS, Windows or Linux), and the cloud stays locked unless you deliberately open it.',
  features: [
    { title: 'Every file type', text: 'Word, PDF, PowerPoint, Excel, CSV, JSON, Parquet, Markdown, images, audio and video.' },
    { title: 'Ask, analyse, act', text: 'Questions, data analysis and multi-step tasks in one place.' },
    { title: 'Answers you can check', text: 'Every answer shows its sources, scores and steps.' },
    { title: 'Stays on your computer', text: 'Runs locally; the cloud is locked unless you open it.' },
  ],
  video: { youtubeId: '5_e7xSsJO6k', title: 'Offline AI: Private Agentic AI' },
  page: '/labs/guideme',
}

export const liveLabsPro: Prototype = {
  id: 'live-labs-pro',
  name: 'Live Labs Pro',
  tagline: 'Private agentic AI that verifies its answers',
  summary:
    'An agentic AI that plans, searches, calculates and then checks its own claims with a second model, with an answer report card for accuracy, tokens and cost. Runs offline, in the cloud or hybrid.',
  features: [
    { title: 'Plans and acts', text: 'Searches, calculates and works through multi-step tasks.' },
    { title: 'Checks itself', text: 'A second model verifies the claims in every answer.' },
    { title: 'Report card', text: 'Accuracy, tokens and cost for each answer.' },
    { title: 'Runs where you need it', text: 'Offline, in the cloud or hybrid.' },
  ],
  video: { youtubeId: 'NVsrg5MoV_k', title: 'Live Labs Pro: Private Agentic AI That Verifies Its Answers' },
}

export const prototypes: Prototype[] = [guideMe, liveLabsPro]

/** File types GuideMe reads, shown as chips on its page. */
export const guideMeFiles = ['Word', 'PDF', 'PowerPoint', 'Excel', 'CSV', 'JSON', 'Parquet', 'Markdown', 'Images', 'Audio', 'Video']
