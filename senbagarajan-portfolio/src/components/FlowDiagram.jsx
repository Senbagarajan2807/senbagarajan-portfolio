import { ChevronRight } from 'lucide-react'
export default function FlowDiagram({ stages = [], label }) {
  if (!stages.length) return null
  return (
    <div className="mt-5">
      {label && (
        <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-cloud-400">
          {label}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-y-2">
        {stages.map((s, i) => (
          <div key={s} className="flex items-center">
            <span className="rounded-md border border-line bg-ink-600/70 px-2.5 py-1 font-mono text-[11px] text-cloud-200">
              {s}
            </span>
            {i < stages.length - 1 && (
              <ChevronRight className="mx-0.5 h-3.5 w-3.5 shrink-0 text-accent/60" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
