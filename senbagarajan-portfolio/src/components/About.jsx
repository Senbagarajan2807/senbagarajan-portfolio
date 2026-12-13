import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { about, profile } from '../data/content.js'
import profileImg from '../assets/profile.jpg'

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-line/40 py-24 sm:py-28">
      <div className="shell">
        <SectionHeading eyebrow="About" index="01" title="A backend engineer in the making." />

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          
          <Reveal>
            <div className="relative mx-auto max-w-[320px] lg:mx-0">
              <div className="pointer-events-none absolute -inset-3 -z-10 rounded-2xl bg-accent/10 blur-2xl" />
              <div className="overflow-hidden rounded-2xl border border-line bg-ink-600">
                <img
                  src={profileImg}
                  alt="Portrait of Senbagarajan S"
                  className="aspect-square w-full object-cover grayscale-[15%]"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-cloud-400">
                <span>{profile.name}</span>
                <span>{profile.location}</span>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="font-serif text-xl leading-snug text-cloud-100 sm:text-2xl">
                {about.lead}
              </p>
            </Reveal>
            <div className="mt-7 space-y-5">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.05 * (i + 1)}>
                  <p className="text-[15px] leading-relaxed text-cloud-300">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
