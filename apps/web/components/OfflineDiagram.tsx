// Offline AI at a glance: data, model and team inside the client's premises; the cloud is cut off.

/** Everything inside the client's walls; the cloud is cut off. */
export default function OfflineDiagram() {
  const node = 'rounded-xl border border-white/15 bg-white/[0.06] px-2 py-3 text-center sm:px-4'
  const sub = 'hidden text-[11px] text-secondary/50 sm:block'
  return (
    <figure className="relative" aria-label="Diagram: your data, the AI model and your team all sit inside your premises; nothing goes to the cloud.">
      {/* The cloud, cut off */}
      <div className="mb-3 flex flex-col items-center">
        <div className="relative rounded-full border border-dashed border-white/25 px-5 py-2 text-sm text-secondary/50">
          ☁️ Cloud AI APIs
          <span className="absolute left-2 right-2 top-1/2 h-px -rotate-6 bg-rose-400/80" aria-hidden="true" />
        </div>
        <div className="relative h-10 w-px bg-gradient-to-b from-white/25 to-transparent" aria-hidden="true">
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">no link</span>
        </div>
      </div>

      {/* The premises */}
      <div className="rounded-3xl border-2 border-dashed border-emerald-300/40 bg-emerald-300/[0.04] p-5 sm:p-7">
        <p className="mb-5 flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
          <span>Your premises</span>
          <span className="flex items-center gap-1.5 text-emerald-300/80"><span className="h-2 w-2 rounded-full bg-emerald-400" />offline</span>
        </p>

        <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5 sm:gap-3">
          <div className={node}>
            <span className="block text-2xl" aria-hidden="true">🗂️</span>
            <span className="mt-1 block text-xs font-semibold sm:text-sm">Your data</span>
            <span className={sub}>docs · records · images</span>
          </div>
          <Arrow />
          <div className="rounded-xl border border-amber-300/50 bg-amber-300/10 px-2 py-4 sm:px-4 text-center shadow-[0_0_40px_-10px_rgba(252,211,77,0.5)]">
            <span className="block text-2xl" aria-hidden="true">🧠</span>
            <span className="mt-1 block text-xs font-semibold sm:text-sm">Local AI model</span>
            <span className={sub}>on your hardware</span>
          </div>
          <Arrow />
          <div className={node}>
            <span className="block text-2xl" aria-hidden="true">👩‍💻</span>
            <span className="mt-1 block text-xs font-semibold sm:text-sm">Your team</span>
            <span className={sub}>apps · assistants</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px] text-secondary/55">
          {['🖥️ On-prem server', '💻 Laptop', '📟 Edge device'].map((h) => (
            <span key={h} className="rounded-lg bg-white/[0.04] px-2 py-2">{h}</span>
          ))}
        </div>
      </div>
    </figure>
  )
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5 text-emerald-300/70" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  )
}
