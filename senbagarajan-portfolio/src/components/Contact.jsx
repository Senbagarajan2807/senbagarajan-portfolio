import { Mail, Phone, Github, Linkedin, Download, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { profile } from '../data/content.js'

const channels = [
  {
    icon: Mail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phoneHref}`,
    external: false,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'Senbagarajan2807',
    href: profile.github,
    external: true,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'senbagarajan-s',
    href: profile.linkedin,
    external: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-line/40 py-24 sm:py-28">
      <div className="shell">
        <div className="overflow-hidden rounded-2xl border border-line bg-ink-700/60">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            
            <div>
              <Reveal>
                <span className="eyebrow">Let's Connect</span>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-6 font-serif text-3xl font-medium leading-[1.1] tracking-tightest text-cloud-100 sm:text-4xl">
                  Open to internships, projects and backend engineering roles.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-cloud-300">
                  Whether it's a backend or full-stack opportunity, an AI-integration
                  project, or just a conversation about engineering — my inbox is open.
                  I'll do my best to reply promptly.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink-900 transition-all hover:bg-accent-soft"
                  >
                    <Mail className="h-4 w-4" />
                    Say hello
                  </a>
                  <a
                    href={profile.resume}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-600/50 px-6 py-3 text-sm font-medium text-cloud-200 transition-all hover:border-accent/50 hover:text-cloud-100"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </a>
                </div>
              </Reveal>
            </div>

            
            <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {channels.map((c, i) => (
                <Reveal key={c.label} delay={0.05 * i}>
                  <a
                    href={c.href}
                    target={c.external ? '_blank' : undefined}
                    rel={c.external ? 'noreferrer noopener' : undefined}
                    className="group flex h-full flex-col justify-between gap-6 bg-ink-700/70 p-6 transition-colors hover:bg-ink-600/80"
                  >
                    <span className="flex items-center justify-between">
                      <c.icon
                        className="h-5 w-5 text-accent"
                        strokeWidth={1.75}
                      />
                      <ArrowUpRight className="h-4 w-4 text-cloud-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </span>
                    <span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-cloud-400">
                        {c.label}
                      </span>
                      <span className="mt-1.5 block break-all text-[14px] text-cloud-100">
                        {c.value}
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
