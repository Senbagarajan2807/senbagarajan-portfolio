import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
import { profile, navLinks } from '../data/content.js'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line/40 py-12">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-md border border-line bg-ink-600 font-serif text-base font-semibold text-accent">
                S
              </span>
              <span className="font-mono text-[13px] text-cloud-200">
                senbagarajan<span className="text-accent">.dev</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-cloud-400">
              {profile.title} · {profile.subtitle}. Building backend systems and
              exploring intelligent software.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[13px] text-cloud-300 transition-colors hover:text-accent"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: profile.github, label: 'GitHub' },
              { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-md border border-line bg-ink-600/50 text-cloud-300 transition-all hover:border-accent/50 hover:text-accent"
              >
                <s.icon className="h-4.5 w-4.5 h-[18px] w-[18px]" strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line/40 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-cloud-400">
            © {year} {profile.name}. Built with React, Vite & Tailwind CSS.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cloud-400 transition-colors hover:text-accent"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
