// Projects shown on /work. Keep every line to what was actually delivered, and every result to what the
// client has seen and agreed to show.
// Screenshots live in public/work/ (desktop 1440×900, mobile 390×844 @2x); re-capture them when a site changes.
// Projects without a public site use an illustration instead (`visual`, drawn in app/work/page.tsx).

export interface Project {
  id: string
  client: string
  sector: string
  /** Where the client is based or the product is used. */
  place?: string
  title: string
  summary: string
  built: string[]
  tags: string[]
  /** Measured outcomes, shown as large numbers. */
  results?: { value: string; label: string }[]
  /** Public site of the client; adds a "Visit" button. */
  url?: string
  /** Pages on our own site to go deeper. */
  links?: { label: string; href: string }[]
  /** A smaller, related piece of work for the same client. */
  alsoBuilt?: { label: string; url: string }
  shots?: { desktop: string; mobile: string }
  /** Illustration used when there is no site to screenshot. */
  visual?: 'guideme' | 'enquiry-pipeline' | 'order-agents' | 'museum-pass'
  /** Background tint behind the screenshots or illustration. */
  tint: string
}

// ── AI work ────────────────────────────────────────────────────────────────

/** Our own Offline AI product. */
export const guideMe: Project = {
  id: 'guideme',
  client: 'uniAiverse · our product',
  sector: 'Offline AI',
  title: 'GuideMe: private AI for every document, in every Indian language',
  summary:
    'Our offline AI platform, now at version 6.1. It runs in the browser on your own computer (macOS, Windows or Linux). Add your files, then ask questions, analyse data and run multi-step tasks. The cloud stays locked unless you deliberately open it.',
  built: [
    'Reads Word, PDF, PowerPoint, Excel, CSV, JSON, Parquet, Markdown, images, audio and video',
    'Answers questions, analyses data and runs multi-step tasks',
    'Every answer shows its sources, scores and steps',
    'Runs on your own computer, with the cloud locked by default',
  ],
  tags: ['Offline AI', 'Our product', 'Private by design'],
  links: [
    { label: 'Explore Offline AI', href: '/services/offline-ai' },
    { label: 'Watch the demos', href: '/demos' },
  ],
  visual: 'guideme',
  tint: 'from-[#0f1b2e] to-[#070c16]',
}

export const aiProjects: Project[] = [
  {
    id: 'future-spaces',
    client: 'Future Spaces Realty',
    sector: 'Real estate',
    place: 'Pune',
    title: 'An automation pipeline that raises and resolves every enquiry',
    summary:
      'A forward-deployed engineering project: our engineers worked with the Future Spaces team to automate how their agents and customers raise and resolve enquiries, replacing the manual back-and-forth.',
    built: [
      'One pipeline for agents and customers to raise enquiries',
      'Enquiries resolved through automation, not manual follow-up',
      'Running across every platform the team works on',
    ],
    results: [
      { value: '70%', label: 'lower manual cost' },
      { value: '35%', label: 'time saved on every platform' },
    ],
    tags: ['Forward-deployed engineering', 'Automation pipeline', 'Real estate'],
    visual: 'enquiry-pipeline',
    tint: 'from-[#efe6d6] to-[#f8f3ea]',
  },
  {
    id: 'solh',
    client: 'SOLH',
    sector: 'Food & beverage',
    title: 'AI agents that track orders and keep the supply chain moving',
    summary:
      'AI agents for SOLH, the cold coffee and milkshake brand: they track orders and coordinate with SOLH’s clients, so the supply chain runs smoothly without the team chasing every update.',
    built: [
      'Agents that track every order',
      'Agents that coordinate with clients on their orders',
      'A smoother supply chain from order to delivery',
    ],
    results: [{ value: '32%', label: 'profit growth in the first quarter' }],
    tags: ['AI agents', 'Supply chain', 'D2C'],
    alsoBuilt: { label: 'We also built their brand website', url: 'https://www.solhfagito.com/' },
    visual: 'order-agents',
    tint: 'from-[#3a2516] to-[#1c120b]',
  },
]

// ── Platforms ──────────────────────────────────────────────────────────────

export const featured: Project = {
  id: 'indian-army',
  client: 'Indian Army',
  sector: 'Defence',
  title: 'The booking platform for Asia’s largest artillery museum',
  summary:
    'An online booking platform for the Indian Army’s artillery museum, so visitors can book their visit ahead and the museum manages its bookings in one place.',
  built: ['Online visit booking for the public', 'Bookings managed in one place by the museum'],
  tags: ['Booking platform', 'Government & defence', 'Web platform'],
  visual: 'museum-pass',
  tint: 'from-[#1f2a1d] to-[#0f140e]',
}

export const projects: Project[] = [
  {
    id: 'vivekanand',
    client: 'Swami Vivekanand Group of Institutions',
    sector: 'Education',
    place: 'Indore',
    title: 'A college website and ERP, end to end',
    summary:
      'The academic website for the group’s engineering and pharmacy colleges, together with the ERP that runs the institution behind it.',
    built: [
      'Separate Engineering and Pharmacy sites under one group',
      'College ERP, built end to end',
      'Admissions enquiries, placements and a 360° campus tour',
    ],
    tags: ['Website', 'ERP', 'Education'],
    url: 'https://vivekanandgroup.com/',
    shots: { desktop: '/work/vivekanand-desktop.jpg', mobile: '/work/vivekanand-mobile.jpg' },
    tint: 'from-[#dbe6ff] to-[#eef2ff]',
  },
  {
    id: 'truderm',
    client: 'Truderm Clinics',
    sector: 'Healthcare',
    place: 'Indore',
    title: 'A booking platform for a skin and hair clinic',
    summary:
      'A website and consultation booking platform for a dermatology, hair and laser clinic, built to be found by patients searching locally.',
    built: [
      'Consultation booking',
      'Treatment pages for skin, hair and laser care',
      'Doctor profile, gallery and blog for local search',
    ],
    tags: ['Booking platform', 'Healthcare', 'SEO'],
    url: 'https://www.trudermclinics.com/',
    shots: { desktop: '/work/truderm-desktop.jpg', mobile: '/work/truderm-mobile.jpg' },
    tint: 'from-[#fbdbe6] to-[#fdeef3]',
  },
]

/** Every project, AI work first. */
export const allWork: Project[] = [guideMe, ...aiProjects, featured, ...projects]

export const sectors = [...new Set(allWork.map((p) => p.sector))]

/** Headline results across client projects, for the hero. */
export const headlineResults = aiProjects.flatMap((p) => (p.results ?? []).map((r) => ({ ...r, client: p.client })))
