/** "Prototype" badge for Labs: these are proofs of concept, not products for sale. */
export default function PrototypeBadge({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border border-a-accent/40 bg-a-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-a-accent ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-a-accent" aria-hidden="true" /> Prototype
    </span>
  )
}
