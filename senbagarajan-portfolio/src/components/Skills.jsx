import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { skillGroups, levelLabels } from '../data/content.js'

const dot = {
  core: 'bg-accent',
  working: 'bg-accent/55',
  learning: 'bg-cloud-400/50',
}

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-line/40 py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Toolkit"
          index="02"
          title="Technical skills."
          lede="Grouped by role, with an honest signal of where each one sits — no invented percentages."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.label} delay={0.04 * gi}>
              <div className="h-full bg-ink-700/70 p-6 transition-colors hover:bg-ink-600/70">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.28em] text-accent">
                  {group.label}
                </h3>
                <ul className="mt-5 space-y-3">
                  {group.items.map((s) => (
                    <li
                      key={s.name}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="flex items-center gap-2.5 text-[14px] text-cloud-200">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${dot[s.level]}`}
                        />
                        {s.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-cloud-400">
                        {levelLabels[s.level]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

      
        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-cloud-400">
            {Object.entries(levelLabels).map(([k, v]) => (
              <span key={k} className="flex items-center gap-2">
                <span className={`h-1.5 w-1.5 rounded-full ${dot[k]}`} />
                {v}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
