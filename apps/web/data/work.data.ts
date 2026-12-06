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
  },
]

export const sectors = [featured, ...projects].map((p) => p.sector)
