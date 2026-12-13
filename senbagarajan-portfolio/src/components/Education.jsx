import { GraduationCap } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { education } from '../data/content.js'

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-t border-line/40 py-24 sm:py-28">
      <div className="shell">
        <SectionHeading eyebrow="Background" index="05" title="Education." />

        <Reveal>
          <div className="mt-12 overflow-hidden rounded-xl border border-line bg-ink-700/60">
            <div className="flex flex-col gap-6 p-7 sm:flex-row sm:items-start sm:gap-7 sm:p-9">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-line bg-ink-600 text-accent">
                <GraduationCap className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <div className="flex-1">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="font-serif text-xl font-medium text-cloud-100">
                    {education.institution}
                  </h3>
                  <span className="font-mono text-[12px] text-accent">
                    {education.graduation}
                  </span>
                </div>
                <p className="mt-2 text-[15px] text-cloud-200">{education.degree}</p>
                <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-cloud-400">
                  {education.note}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
