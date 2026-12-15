// The three services uniAiverse offers, in this order: Consultancy, Academy, Engineering. Single source for the /services page, the homepage (hero panel and
// services carousel), the header menu and the footer.

export interface Offering {
  id: 'consultancy' | 'academy' | 'engineering'
  number: string
  icon: string
  title: string
  /** Three-word rhythm shown on the homepage. */
  verbs: [string, string, string]
  /** One line: what this service is. */
  tagline: string
  summary: string
  /** What we do under this service. */
  includes: string[]
  /** Who it is for. */
  forWho: string
  /** Deeper pages under this service. */
  links: { label: string; href: string }[]
  cta: { label: string; href: string }
}

export const offerings: Offering[] = [
  {
    id: 'consultancy',
    number: '01',
    icon: '🧭',
    title: 'Consultancy',
    verbs: ['Assess', 'Prioritize', 'Decide'],
    tagline: 'We guide your AI projects from idea to decision.',
    summary:
      'Independent advice for the projects you are planning or already running: what to build, how to build it, and what it will cost.',
    includes: [
      'AI strategy and project roadmaps',
      'Use-case discovery and feasibility',
      'Architecture and tech-stack reviews',
      'Build-vs-buy and vendor selection',
      'LLM cost estimation and delivery oversight',
    ],
    forWho: 'Founders and leaders deciding where AI fits and how to deliver it.',
    links: [
      { label: 'AI strategy & roadmap', href: '/services/ai-strategy' },
      { label: 'GenAI for business', href: '/services/genai-business' },
    ],
    cta: { label: 'Book a consultation', href: '/services#contact' },
  },
  {
    id: 'academy',
    number: '02',
    icon: '🎓',
    title: 'Academy',
    verbs: ['Learn', 'Build', 'Grow'],
    tagline: 'We train teams and mentor individuals.',
    summary:
      'Role-based AI courses for companies, a hands-on mentorship cohort and software engineering courses for individuals, built around real projects, not theory.',
    includes: [
      '25 courses across 10 tracks, from AI for All to Agentic AI',
      'Corporate training and working workshops',
      '12-week GenAI & Agentic AI mentorship cohort',
      'Software engineering: DSA, MERN / MEAN & Next.js, Full Stack and Full Stack DevOps',
      'Capstone projects, reviews and interview preparation',
    ],
    forWho: 'Companies upskilling their people, and students or professionals moving into AI or software engineering.',
    links: [
      { label: 'Academy & course catalogue', href: '/academy' },
      { label: 'Agentic AI & LLM Economics workshop', href: '/academy/agentic-ai-llm-economics' },
      { label: '12-week cohort', href: '/academy/genai-agentic-cohort' },
      { label: 'Full Stack DevOps: 0 → 1 Engineer', href: '/academy/full-stack-devops' },
    ],
    cta: { label: 'Visit the Academy', href: '/academy' },
  },
  {
    id: 'engineering',
    number: '03',
    icon: '⚙️',
    title: 'Engineering',
    verbs: ['Design', 'Build', 'Deploy'],
    tagline: 'We build AI products and full-stack applications.',
    summary:
      'From first prototype to production: AI features, agents and complete web applications, built, tested and deployed by one team.',
    includes: [
      'AI products and full-stack web applications',
      'Generative AI and agentic systems',
      'Offline AI on your own hardware: no internet, no data leaving',
      'RAG knowledge assistants and chatbots',
      'LLM integrations and workflow automation',
      'Deployment, monitoring and MLOps',
    ],
    forWho: 'Startups and teams that need a product shipped, not a slide deck.',
    links: [
      { label: 'Offline AI', href: '/services/offline-ai' },
      { label: 'Generative AI', href: '/services/generative-ai' },
      { label: 'Agentic AI', href: '/services/agentic-ai' },
      { label: 'RAG systems', href: '/services/rag-systems' },
      { label: 'Chatbots & assistants', href: '/services/ai-chatbots' },
      { label: 'LLM integrations', href: '/services/llm-integration' },
      { label: 'Automation', href: '/services/ai-automation' },
      { label: 'AI & machine learning', href: '/services/ai-ml' },
      { label: 'MLOps', href: '/services/mlops' },
    ],
    cta: { label: 'Discuss your build', href: '/services#contact' },
  },
]
