import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { engineeringFocus } from '../data/content.js'

export default function EngineeringFocus() {
  return (
    <section id="focus" className="scroll-mt-24 border-t border-line/40 py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Currently Learning"
          index="04"
          title="Engineering focus."
          lede="The fundamentals I'm actively deepening — areas of ongoing study, not claimed professional experience."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {engineeringFocus.map((f, i) => (
            <Reveal key={f.title} delay={0.03 * i}>
              <div className="group h-full bg-ink-700/70 p-6 transition-colors hover:bg-ink-600/70">
                <span className="font-mono text-[11px] text-accent/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2.5 text-[15px] font-semibold text-cloud-100">
                  {f.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-cloud-400">
                  {f.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
