'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navLinks, type NavLink } from '@/data/navigation.data'
import { offerings } from '@/data/offerings.data'
import AuthButton from '@/components/auth/AuthButton'
import BrandLogo from '@/components/BrandLogo'
import ThemeToggle from '@/components/academy/ThemeToggle'

// The Services dropdown sits after this many nav links (About).
const SERVICES_AFTER = navLinks.findIndex((l) => l.label === 'About') + 1

// Academy (training and courses) has its own top-level "Academy" link, so the menu lists the other services.
const menuServices = offerings.filter((o) => o.id !== 'academy')

/** Colours per variant: "deck" is the dark site header; "light" follows the light/dark theme of the light pages (components/LightShell.tsx). */
const styles = {
  deck: {
    bar: 'bg-primary-dark/95 backdrop-blur-sm border-b border-primary-light/20',
    link: 'text-secondary hover:text-primary-light',
    active: 'text-primary-light',
    panel: 'bg-[#070b18] border-white/10',
    item: 'hover:bg-white/[0.06]',
    icon: 'bg-white/[0.06] border-white/10',
    itemTitle: 'text-white group-hover:text-amber-200',
    itemText: 'text-white/55',
    panelLink: 'text-primary-light hover:text-white hover:bg-white/[0.04] border-white/10',
    cta: 'bg-primary hover:bg-primary-light text-secondary hover:shadow-lg hover:shadow-primary-light/50',
    mobilePanel: 'bg-primary/30',
    mobileAll: 'bg-primary hover:bg-primary-light text-secondary',
  },
  light: {
    bar: 'bg-a-paper/85 backdrop-blur-xl border-b border-a-line',
    link: 'text-a-ink/80 hover:text-a-ink',
    active: 'text-a-ink',
    panel: 'bg-a-card border-a-line',
    item: 'hover:bg-a-sunk',
    icon: 'bg-a-sunk border-a-line',
    itemTitle: 'text-a-ink group-hover:text-a-brand',
    itemText: 'text-a-muted',
    panelLink: 'text-a-brand hover:bg-a-sunk border-a-line',
    cta: 'bg-a-ink text-a-paper hover:bg-a-brand hover:text-a-on-brand',
    mobilePanel: 'bg-a-sunk',
    mobileAll: 'bg-a-ink text-a-paper',
  },
}

type Styles = (typeof styles)[keyof typeof styles]

const Chevron = ({ open }: { open: boolean }) => (
  <svg className={`w-4 h-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path d="M19 9l-7 7-7-7" />
  </svg>
)

/** Desktop dropdown for a nav link with children (none at the moment). Opens on hover or click. */
function DesktopDropdown({ link, s, active, className }: { link: NavLink; s: Styles; active: boolean; className: string }) {
  const [open, setOpen] = useState(false)
  const timer = useRef<NodeJS.Timeout | null>(null)
  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => { if (timer.current) clearTimeout(timer.current); setOpen(true) }}
      onMouseLeave={() => { timer.current = setTimeout(() => setOpen(false), 300) }}
    >
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}
        className={`${active ? s.active : s.link} transition-colors duration-300 font-medium flex items-center space-x-1`}>
        <span>{link.label}</span>
        <Chevron open={open} />
      </button>
      {open && (
        <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[300px] whitespace-normal rounded-2xl shadow-2xl border p-2 animate-fade-in ${s.panel}`}>
          <ul>
            {link.children!.map((c) => (
              <li key={c.href}>
                <Link href={c.href} onClick={() => setOpen(false)} className={`group flex items-start gap-4 rounded-xl p-3 transition-colors ${s.item}`}>
                  <span className={`w-10 h-10 shrink-0 rounded-lg border flex items-center justify-center text-lg ${s.icon}`} aria-hidden="true">{c.icon}</span>
                  <span>
                    <span className={`block font-semibold transition-colors ${s.itemTitle}`}>{c.label}</span>
                    {c.text && <span className={`block text-sm leading-snug ${s.itemText}`}>{c.text}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

/** Mobile version: a button that expands the child links in place. */
function MobileDropdown({ link, s, className, onNavigate }: { link: NavLink; s: Styles; className: string; onNavigate: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={className}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}
        className={`${s.link} transition-colors duration-300 font-medium flex items-center space-x-1 w-full`}>
        <span>{link.label}</span>
        <Chevron open={open} />
      </button>
      {open && (
        <div className={`mt-3 ml-4 space-y-1 rounded-xl p-3 ${s.mobilePanel}`}>
          {link.children!.map((c) => (
            <Link key={c.href} href={c.href} onClick={onNavigate} className={`flex items-center gap-3 transition-colors duration-300 py-2 ${s.link}`}>
              <span className="text-lg" aria-hidden="true">{c.icon}</span>
              <span>
                <span className="block text-sm font-semibold">{c.label}</span>
                {c.text && <span className={`block text-xs ${s.itemText}`}>{c.text}</span>}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

const Header = ({ variant = 'deck', cta = { label: 'Get Started', href: '/#contact' } }: {
  variant?: 'deck' | 'light'
  /** The button at the end of the nav. */
  cta?: { label: string; href: string }
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const pathname = usePathname()
  const s = styles[variant]
  const light = variant === 'light'

  const isActive = (href: string) => href !== '/' && !href.includes('#') && (pathname === href || pathname.startsWith(`${href}/`))

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
    }
    setIsServicesOpen(true)
  }

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false)
    }, 300) // 300ms delay before closing
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 ${s.bar}`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" aria-label="uniAiverse home" className={`flex items-center ${light ? 'text-a-ink' : ''}`}>
            <BrandLogo size={48} tone={light ? 'inherit' : 'dark'} />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-6 2xl:gap-8 whitespace-nowrap">
            {navLinks.map((link, i) => link.children ? (
              <DesktopDropdown key={link.label} link={link} s={s}
                active={link.children.some((c) => isActive(c.href))}
                className={i < SERVICES_AFTER ? 'order-1' : 'order-3'} />
            ) : (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`${i < SERVICES_AFTER ? 'order-1' : 'order-3'} ${isActive(link.href) ? s.active : s.link} transition-colors duration-300 font-medium`}
              >
                {link.label}
              </Link>
            ))}

            {/* Services Dropdown (sits after About) */}
            <div
              className="relative order-2"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                aria-expanded={isServicesOpen}
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`${s.link} transition-colors duration-300 font-medium flex items-center space-x-1`}
              >
                <span>Services</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>

              {isServicesOpen && (
                <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[380px] whitespace-normal rounded-2xl shadow-2xl border p-2 animate-fade-in ${s.panel}`}>
                  <ul>
                    {menuServices.map((o) => (
                      <li key={o.id}>
                        <Link href={`/services#${o.id}`} onClick={() => setIsServicesOpen(false)}
                          className={`group flex items-start gap-4 rounded-xl p-3 transition-colors ${s.item}`}>
                          <span className={`w-10 h-10 shrink-0 rounded-lg border flex items-center justify-center text-lg ${s.icon}`} aria-hidden="true">{o.icon}</span>
                          <span>
                            <span className={`block font-semibold transition-colors ${s.itemTitle}`}>{o.title}</span>
                            <span className={`block text-sm leading-snug ${s.itemText}`}>{o.tagline}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/services" onClick={() => setIsServicesOpen(false)}
                    className={`block mt-1 rounded-xl px-3 py-2.5 text-sm font-semibold border-t transition-colors ${s.panelLink}`}>
                    View all services →
                  </Link>
                </div>
              )}
            </div>

            {light && <div className="order-4"><ThemeToggle /></div>}

            <div className="order-4"><AuthButton tone={variant} /></div>

            <Link
              href={cta.href}
              className={`order-4 px-6 py-2 rounded-full font-semibold transition-all duration-300 ${s.cta}`}
            >
              {cta.label}
            </Link>
          </div>

          {/* Mobile: theme switch + menu button */}
          <div className="xl:hidden flex items-center gap-3">
            {light && <ThemeToggle />}
            <button
              className={`focus:outline-none ${light ? 'text-a-ink' : 'text-secondary'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="xl:hidden mt-4 pb-4">
            <div className="flex flex-col gap-4">
              {navLinks.map((link, i) => link.children ? (
                <MobileDropdown key={link.label} link={link} s={s}
                  className={i < SERVICES_AFTER ? 'order-1' : 'order-3'}
                  onNavigate={() => setIsMenuOpen(false)} />
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={`${i < SERVICES_AFTER ? 'order-1' : 'order-3'} ${isActive(link.href) ? s.active : s.link} transition-colors duration-300 font-medium`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile Services Dropdown */}
              <div className="order-2">
                <button
                  type="button"
                  aria-expanded={isServicesOpen}
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className={`${s.link} transition-colors duration-300 font-medium flex items-center space-x-1 w-full`}
                >
                  <span>Services</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>

                {isServicesOpen && (
                  <div className={`mt-3 ml-4 space-y-1 rounded-xl p-3 ${s.mobilePanel}`}>
                    {menuServices.map((o) => (
                      <Link
                        key={o.id}
                        href={`/services#${o.id}`}
                        className={`flex items-center gap-3 transition-colors duration-300 py-2 ${s.link}`}
                        onClick={() => {
                          setIsMenuOpen(false)
                          setIsServicesOpen(false)
                        }}
                      >
                        <span className="text-lg" aria-hidden="true">{o.icon}</span>
                        <span>
                          <span className="block text-sm font-semibold">{o.title}</span>
                          <span className={`block text-xs ${s.itemText}`}>{o.tagline}</span>
                        </span>
                      </Link>
                    ))}
                    <Link
                      href="/services"
                      className={`flex items-center justify-center space-x-2 rounded-lg py-3 mt-3 font-semibold text-sm transition-all duration-300 ${s.mobileAll}`}
                      onClick={() => {
                        setIsMenuOpen(false)
                        setIsServicesOpen(false)
                      }}
                    >
                      <span>View All Services</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M9 5l7 7-7 7"></path>
                      </svg>
                    </Link>
                  </div>
                )}
              </div>

              <div className="order-4"><AuthButton tone={variant} mobile onNavigate={() => setIsMenuOpen(false)} /></div>

              <Link
                href={cta.href}
                className={`order-4 px-6 py-2 rounded-full font-semibold transition-all duration-300 text-center ${s.cta}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {cta.label}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header
