// Projects shown on /work. Keep every line to what was actually delivered and is visible on the live product.
// Screenshots live in public/work/ (desktop 1440×900, mobile 390×844 @2x); re-capture them when a site changes.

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
  url?: string
  shots?: { desktop: string; mobile: string }
  /** Background tint behind the screenshots. */
  tint: string
  /** AI work delivered for the same client, shown under the website case study. */
  ai?: AiWork
}

export interface AiWork {
  kind: string
  title: string
  summary: string
  built: string[]
  /** Measured outcomes the client has agreed to show. */
  results: { value: string; label: string }[]
}

export const featured: Project = {
  id: 'indian-army',
  client: 'Indian Army',
  sector: 'Defence',
  title: 'The booking platform for Asia’s largest artillery museum',
  summary:
    'An online booking platform for the Indian Army’s artillery museum, so visitors can book their visit ahead and the museum manages its bookings in one place.',
  built: ['Online visit booking for the public', 'Bookings managed in one place by the museum'],
  tags: ['Booking platform', 'Government & defence', 'Web platform'],
  tint: 'from-[#1f2a1d] to-[#0f140e]',
}

// Order on the page: SOLH and Future Spaces first (they also have AI work), then the rest.
export const projects: Project[] = [
  {
    id: 'solh',
    client: 'SOLH',
    sector: 'Food & beverage',
    title: 'A brand website for a cold coffee and milkshake brand',
    summary:
      'An immersive brand site for SOLH’s cold coffees and milkshakes: pick a world, and the whole page changes with it.',
    built: [
      'Story-led brand website',
      'A product world for each range and flavour',
      'Designed for phones first',
    ],
    tags: ['Brand website', 'D2C', 'Motion'],
    url: 'https://www.solhfagito.com/',
    shots: { desktop: '/work/solhfagito-desktop.jpg', mobile: '/work/solhfagito-mobile.jpg' },
    tint: 'from-[#3a2516] to-[#1c120b]',
    ai: {
      kind: 'AI agents',
      title: 'AI agents that track orders and coordinate with clients',
      summary: 'Agents that track every order and keep SOLH’s clients updated, so the supply chain runs smoothly without the team chasing each update.',
      built: ['Order tracking agent', 'Client coordination agent', 'Smoother supply chain'],
      results: [{ value: '32%', label: 'profit growth in the first quarter' }],
    },
  },
  {
    id: 'future-spaces',
    client: 'Future Spaces Realty',
    sector: 'Real estate',
    place: 'Pune',
    title: 'A website for a real-estate advisory',
    summary:
      'The website for a Pune real-estate advisory: who they are, the projects they represent, and a direct line for buyers to get in touch.',
    built: ['Company and services website', 'Project showcase', 'Buyer enquiries'],
    tags: ['Website', 'Real estate', 'Lead generation'],
    url: 'https://futurespacesrealty.com',
    shots: { desktop: '/work/futurespaces-desktop.jpg', mobile: '/work/futurespaces-mobile.jpg' },
    tint: 'from-[#efe6d6] to-[#f8f3ea]',
    ai: {
      kind: 'Forward-deployed engineering',
      title: 'An automation pipeline for enquiries',
      summary: 'Our engineers worked with the Future Spaces team to automate how their agents and customers raise and resolve enquiries, replacing manual follow-up.',
      built: ['One pipeline for agents and customers', 'Enquiries raised and resolved automatically', 'Running on every platform they use'],
      results: [
        { value: '70%', label: 'lower manual cost' },
        { value: '35%', label: 'time saved on every platform' },
      ],
    },
  },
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

export const sectors = [featured, ...projects].map((p) => p.sector)

/** Results from AI work, for the band under the hero. */
export const results = projects.flatMap((p) => (p.ai?.results ?? []).map((r) => ({ ...r, client: p.client })))

/** Our own Offline AI product. */
export const guideMe = {
  name: 'GuideMe',
  version: '6.1',
  title: 'Private AI for every document, in every Indian language',
  summary:
    'A private AI platform in your browser. Add your files, ask questions, analyse data and run multi-step tasks. Everything runs on your own computer (macOS, Windows or Linux), and the cloud stays locked unless you deliberately open it.',
  features: [
    { title: 'Every file type', text: 'Word, PDF, PowerPoint, Excel, CSV, JSON, Parquet, Markdown, images, audio and video.' },
    { title: 'Ask, analyse, act', text: 'Questions, data analysis and multi-step tasks in one place.' },
    { title: 'Answers you can check', text: 'Every answer shows its sources, scores and steps.' },
    { title: 'Stays on your computer', text: 'Runs locally; the cloud is locked unless you open it.' },
  ],
  links: [
    { label: 'Explore Offline AI', href: '/services/offline-ai' },
    { label: 'Watch the demo', href: '/demos' },
  ],
}

/** Industries we have delivered for, with what we built there. Numbered on the page, in the same order as the projects. */
export const industries = [
  { name: 'Defence', text: 'Online visit booking for the Indian Army’s artillery museum.', client: 'Indian Army' },
  { name: 'Food & beverage', text: 'A story-led D2C brand site, and AI agents that track orders and coordinate with clients.', client: 'SOLH' },
  { name: 'Real estate', text: 'A company website, and an automation pipeline that raises and resolves enquiries.', client: 'Future Spaces Realty' },
  { name: 'Education', text: 'College websites, a full ERP, admissions and placements for a group of institutions.', client: 'Swami Vivekanand Group' },
  { name: 'Healthcare', text: 'Consultation booking and treatment pages built to be found by local patients.', client: 'Truderm Clinics' },
  { name: 'Private & offline AI', text: 'GuideMe, our own platform, for teams whose data cannot leave the building.', client: 'Our product' },
]
