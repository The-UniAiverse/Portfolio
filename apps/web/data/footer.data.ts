
export interface SocialLink {
  name: string
  href: string
  icon: string
}

// Footer "Services" column: the three services (data/offerings.data.ts).
export { offerings as footerServices } from './offerings.data'

export const footerCompany = [
  'About Us',
  'Our Team',
  'Careers',
  'Awards',
  'Testimonials',
  'Contact Us',
]

export const footerSocialLinks: SocialLink[] = [
  { name: 'Facebook', href: '#', icon: "fb" },
  { name: 'X', href: '#', icon: 'X' },
  { name: 'Instagram', href: '#', icon: 'IG' },
  { name: 'YouTube', href: '#', icon: 'YT' },
]

export const footerAddress = {
  line1: 'F/N. 5. First Floor, F building,',
  line2: 'Monika Garden View,',
  line3: 'Near Ropalas Company,',
  line4: 'Pimpri, Pune, 411018.',
  phone: '+91 8956837601',
}

