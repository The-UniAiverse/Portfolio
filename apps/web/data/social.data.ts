// Our social profiles. Shown in the footer and the contact section, and listed for search engines (app/layout.tsx).
// Use the plain profile URL, without share or tracking parameters (?igsh=, ?mibextid=, /s/…).

export type SocialId = 'instagram' | 'facebook' | 'x' | 'reddit'

export interface SocialLink {
  id: SocialId
  name: string
  handle: string
  href: string
  /** Background on hover, in the platform's own colour. */
  hover: string
}

export const socialLinks: SocialLink[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@theuniaiverse',
    href: 'https://www.instagram.com/theuniaiverse/',
    hover: 'hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF]',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'uniAiverse',
    href: 'https://www.facebook.com/profile.php?id=61596360430705',
    hover: 'hover:bg-[#0866FF]',
  },
  { id: 'x', name: 'X', handle: '@uniaiverse', href: 'https://x.com/uniaiverse', hover: 'hover:bg-black' },
  {
    id: 'reddit',
    name: 'Reddit',
    handle: 'u/theuniaiverse',
    href: 'https://www.reddit.com/user/theuniaiverse/',
    hover: 'hover:bg-[#FF4500]',
  },
]
