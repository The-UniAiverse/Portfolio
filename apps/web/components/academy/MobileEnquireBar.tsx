/** Fixed bottom bar on phones: the course at a glance and a way to enquire from anywhere on the page. */
export default function MobileEnquireBar({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="mobile-enquire-bar fixed inset-x-0 bottom-0 z-40 border-t border-a-line bg-a-paper/90 px-4 py-3 backdrop-blur-xl md:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-a-ink">{title}</p>
          <p className="truncate text-xs text-a-muted">{meta}</p>
        </div>
        <a href="#enquire" className="shrink-0 rounded-full bg-a-ink px-5 py-2.5 text-sm font-semibold text-a-paper">Enquire</a>
      </div>
    </div>
  )
}
