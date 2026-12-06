'use client'

import { useSyncExternalStore } from 'react'
import { THEME_KEY, type Theme } from './theme'

// The theme lives on <html data-theme> (set before paint by the root layout script); read it from there,
// so every toggle on the page (desktop and mobile header) stays in sync.
function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => mo.disconnect()
}
const readTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
const serverTheme = (): Theme => 'light'

/** Sun/moon switch for the light pages (Academy, Work). */
export default function ThemeToggle({ className = '' }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, readTheme, serverTheme)

  const flip = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    root.classList.add('theme-switching')
    root.dataset.theme = next
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // Private mode or blocked storage: the theme still applies for this visit.
    }
    window.setTimeout(() => root.classList.remove('theme-switching'), 400)
  }

  const dark = theme === 'dark'
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark theme"
      title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={flip}
      className={`relative inline-flex h-9 w-[4.25rem] shrink-0 items-center rounded-full border border-a-line bg-a-sunk p-1 transition-colors hover:border-a-ink/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-a-brand ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-1 left-1 h-7 w-7 rounded-full bg-a-card shadow-sm ring-1 ring-a-line transition-transform duration-300 ease-out ${dark ? 'translate-x-[2.25rem]' : ''}`}
      />
      <span aria-hidden="true" className={`relative z-10 flex h-7 w-7 items-center justify-center transition-colors ${dark ? 'text-a-muted' : 'text-a-accent'}`}>
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </span>
      <span aria-hidden="true" className={`relative z-10 ml-auto flex h-7 w-7 items-center justify-center transition-colors ${dark ? 'text-a-brand' : 'text-a-muted'}`}>
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      </span>
    </button>
  )
}
