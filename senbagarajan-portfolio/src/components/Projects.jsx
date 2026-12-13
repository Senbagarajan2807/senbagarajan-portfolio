import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Github, ArrowUpRight, Plus, Check } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import FlowDiagram from './FlowDiagram.jsx'
import { projects } from '../data/content.js'

const statusStyles = {
  'In Progress': 'border-amber-400/30 text-amber-300/90 bg-amber-400/5',
  'Practice Project': 'border-cloud-400/25 text-cloud-300 bg-cloud-400/5',
  Academic: 'border-cloud-400/25 text-cloud-300 bg-cloud-400/5',
  Project: 'border-accent/30 text-accent bg-accent/5',
}

function ProjectCard({ project, i }) {
  const [open, setOpen] = useState(false)
  const accentEdge =
    project.accent === 'slate' ? 'before:bg-accent-slate' : 'before:bg-accent'

  return (
    <Reveal delay={0.05 * (i % 2)}>
      <article
        className={`group relative h-full overflow-hidden rounded-xl border border-line bg-ink-700/60 p-7 transition-colors hover:border-line/90 before:absolute before:left-0 before:top-0 before:h-full before:w-[3px] before:opacity-60 ${accentEdge}`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] text-cloud-400">
              {String(i + 1).padStart(2, '0')} · {project.tag}
            </span>
            <h3 className="mt-2 font-serif text-2xl font-medium leading-tight text-cloud-100">
              {project.name}
            </h3>
          </div>
          <span
            className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${
              statusStyles[project.status] || statusStyles.Project
            }`}
          >
            {project.status}
          </span>
        </div>

        <p className="mt-4 flex gap-2.5 text-[13px] leading-relaxed text-cloud-400">
          <span className="mt-[2px] font-mono text-accent/70">↳</span>
          <span className="italic">{project.problem}</span>
        </p>

        <p className="mt-4 text-[14.5px] leading-relaxed text-cloud-300">
          {project.description}
        </p>

        {project.flow && (
          <FlowDiagram label={project.flow.label} stages={project.flow.stages} />
        )}

        
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-5 border-t border-line/50 pt-5">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-cloud-400">
                  Implemented features
                </p>
                <ul className="space-y-2">
                  {project.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-[13.5px] text-cloud-300"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                        strokeWidth={2.5}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

       
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <span
              key={t}
              className="rounded-md border border-line/70 bg-ink-600/50 px-2.5 py-1 font-mono text-[11px] text-cloud-300"
            >
              {t}
            </span>
          ))}
        </div>

       
        <div className="mt-7 flex items-center justify-between border-t border-line/50 pt-5">
          <div className="flex items-center gap-4">
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-cloud-200 transition-colors hover:text-accent"
            >
              <Github className="h-4 w-4" />
              Code
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-cloud-200 transition-colors hover:text-accent"
              >
                Live demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cloud-400 transition-colors hover:text-accent"
            aria-expanded={open}
          >
            {open ? 'Hide details' : 'Details'}
            <Plus
              className={`h-3.5 w-3.5 transition-transform duration-300 ${
                open ? 'rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-t border-line/40 py-24 sm:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Selected Work"
          index="03"
          title="Featured projects."
          lede="Backend, full-stack and AI-integration work. Each project is described by what it actually does — unfinished work is labelled honestly."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
