'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

// Scroll animations (Clients, Labs and Academy pages). Everything is visible straight away for visitors who
// prefer reduced motion (motion-safe: variants), and only CSS transforms/opacity are animated.

/** Fades and slides its content up the first time it scrolls into view. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: shown ? `${delay}ms` : undefined }}
      className={`transition duration-700 ease-out ${shown ? 'opacity-100 translate-y-0' : 'motion-safe:translate-y-10 motion-safe:opacity-0'} ${className}`}
    >
      {children}
    </div>
  )
}

/** The project timeline: a vertical rail (desktop) that fills as the visitor scrolls through the projects. */
export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const fill = fillRef.current
    if (!el || !fill) return
    let frame = 0
    const update = () => {
      frame = 0
      const box = el.getBoundingClientRect()
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - box.top) / box.height))
      fill.style.transform = `scaleY(${progress})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div ref={ref} className="relative lg:pl-24">
      <div className="absolute bottom-0 left-[1.4rem] top-0 hidden w-px bg-a-line lg:block" aria-hidden="true" />
      <div
        ref={fillRef}
        className="absolute bottom-0 left-[1.4rem] top-0 hidden w-px origin-top scale-y-0 bg-a-brand lg:block"
        aria-hidden="true"
      />
      {children}
    </div>
  )
}

/** One stop on the timeline: a numbered node on the rail that lights up when the project reaches mid-screen. */
export function TimelineStop({ n, label, children }: { n: number; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setActive((was) => was || entry.isIntersecting), {
      rootMargin: '-45% 0px -45% 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="relative">
      <div className="absolute -left-24 top-0 hidden w-12 flex-col items-center lg:flex" aria-hidden="true">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-full border font-display text-lg transition duration-500 ${
            active ? 'scale-110 border-a-brand bg-a-brand text-a-on-brand shadow-lg' : 'border-a-line bg-a-paper text-a-muted'
          }`}
        >
          {String(n).padStart(2, '0')}
        </span>
        <span className={`mt-3 max-w-[6rem] bg-a-paper py-1 text-center text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors duration-500 ${active ? 'text-a-ink' : 'text-a-muted'}`}>
          {label}
        </span>
      </div>
      <Reveal>{children}</Reveal>
    </div>
  )
}
