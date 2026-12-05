'use client'

import { useEffect, useState } from 'react'

/** Sticky in-page navigation for a course page, highlighting the section in view. */
export default function CourseSubnav({ items, title }: { items: { id: string; label: string }[]; title: string }) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-140px 0px -55% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [items])

  return (
    <div className="sticky top-[73px] z-30 border-y border-a-line bg-a-paper/85 backdrop-blur-xl">
      <div className="container mx-auto flex items-center gap-6 px-6">
        <p className="hidden xl:block max-w-[16rem] truncate font-display text-lg text-a-ink">{title}</p>
        <nav aria-label="On this page" className="no-scrollbar -mx-6 flex flex-1 gap-1 overflow-x-auto px-6 xl:mx-0 xl:px-0">
          {items.map((i) => (
            <a key={i.id} href={`#${i.id}`} aria-current={active === i.id ? 'true' : undefined}
              className={`relative shrink-0 whitespace-nowrap px-3 py-4 text-sm font-medium transition-colors ${active === i.id ? 'text-a-ink' : 'text-a-muted hover:text-a-ink'}`}>
              {i.label}
              <span className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-a-ink transition-opacity ${active === i.id ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <a href="#enquire" className="hidden md:inline-flex shrink-0 rounded-full bg-a-ink px-5 py-2 text-sm font-semibold text-a-paper transition hover:bg-a-brand hover:text-a-on-brand">
          Enquire now
        </a>
      </div>
    </div>
  )
}
