export interface ContactInfo {
  icon: string
  title: string
  details: string[]
  link?: string
}

// Topics in the contact form. "Training" topics are routed to the training inbox (lib/contact-mail.ts).
export const contactServices = [
  'Engineering: build an AI product or app',
  'Consultancy: advice on an AI project',
  'Mentorship: training and courses',
  'General Inquiry',
]

export const contactInfo: ContactInfo[] = [
  {
    icon: '📍',
    title: 'Address',
    details: [
      'F/N. 5. First Floor, F building,',
      'Monika Garden View,',
      'Near Ropalas Company,',
      'Pimpri, Pune, 411018.',
    ],
  },
  {
    icon: '📞',
    title: 'Phone',
    details: ['+91 8956837601'],
    link: 'tel:+918956837601',
  },
  {
    icon: '✉️',
    title: 'Email',
    details: ['support@uniaiverse.ai'],
    link: 'mailto:support@uniaiverse.ai',
  },
  {
    icon: '🕐',
    title: 'Business Hours',
    details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM'],
  },
]

// The office as listed on our verified Google Business Profile. Used by the map on the contact section
// (components/OfficeMap.tsx) and the business details for search engines (app/layout.tsx).
// Keep name and address exactly as they appear on the profile.
export const office = {
  name: 'uniAiverse',
  street: 'F/N. 5, First Floor, F Building, Monika Garden View, Near Ropalas Company',
  locality: 'Pimpri',
  city: 'Pune',
  region: 'Maharashtra',
  postalCode: '411018',
  country: 'IN',
  phone: '+91 8956837601',
  email: 'support@uniaiverse.ai',
  /** Share link of the Google Business Profile. */
  profileUrl: 'https://maps.app.goo.gl/a526EFLJVHh5DSFf9',
  /** Google Place ID of the profile (starts with "ChIJ"). When set, Get Directions opens the exact listing. */
  placeId: '',
}

/** What Google Maps searches for: the business name plus its address. */
export const officeQuery = `${office.name}, ${office.street}, ${office.locality}, ${office.city} ${office.postalCode}`

/** Free Google Maps embed: no API key, no billing. */
export const officeEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(officeQuery)}&z=16&output=embed`

/** Opens Google Maps with directions to the office from wherever the visitor is. */
export const officeDirectionsUrl =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(officeQuery)}` +
  (office.placeId ? `&destination_place_id=${office.placeId}` : '')

export const contactPageData = {
  heading: {
    prefix: 'Let\'s Start Your',
    highlight: 'AI Journey',
  },
  subheading:
    'Get in touch with our team of AI experts. We\'re here to help transform your business with intelligent solutions.',
  whyChooseUs: [
    {
      title: 'Expert Team',
      description: 'Decades of combined AI/ML experience',
    },
    {
      title: 'Proven Results',
      description: '10-40% ROI gains across use cases',
    },
    {
      title: 'Responsible AI',
      description: 'Ethical, transparent, and fair solutions',
    },
    {
      title: 'End-to-End Support',
      description: 'From strategy to deployment and beyond',
    },
  ],
  socialLinks: [
    { name: 'Facebook', icon: 'FB', href: '#' },
    { name: 'X', icon: 'X', href: '#' },
    { name: 'Instagram', icon: 'IG', href: '#' },
    { name: 'YouTube', icon: 'YT', href: '#' },
  ],
}

