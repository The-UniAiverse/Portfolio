export interface NavItem {
  href: string
  label: string
  icon?: string
  /** One line under the label in a dropdown. */
  text?: string
}

export interface NavLink extends NavItem {
  /** Turns the link into a dropdown (e.g. Resources). */
  children?: NavItem[]
}

// The logo links home, so there is no "Home" item. "Services" is not listed here: the header renders it as a dropdown after About,
// built from data/offerings.data.ts (Consultancy and Engineering; Academy has its own link).
export const navLinks: NavLink[] = [
  { href: '/#about', label: 'About' },
  { href: '/academy', label: 'Academy' },
  { href: '/clients', label: 'Clients' },
  { href: '/labs', label: 'Labs' },
  {
    href: '/blog',
    label: 'Resources',
    children: [
      { href: '/blog', label: 'Blog', icon: '📝', text: 'Articles on putting AI to work' },
      { href: '/videos', label: 'Videos', icon: '🎬', text: 'AI Insights and the story of AI' },
    ],
  },
  { href: '/#contact', label: 'Contact' },
]
