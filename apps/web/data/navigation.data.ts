export interface NavLink {
  href: string
  label: string
}

// "Services" is not listed here: the header renders it as a dropdown after About,
// built from data/offerings.data.ts (Engineering and Consultancy; Mentorship lives under Academy).
export const navLinks: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/academy', label: 'Academy' },
  { href: '/tools', label: 'AI Tools' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/blog', label: 'Blog' },
  { href: '/#contact', label: 'Contact' },
]
