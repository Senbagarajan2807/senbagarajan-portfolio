import { motion } from 'framer-motion'
import { ArrowRight, Github, Download } from 'lucide-react'
import { profile, heroStack } from '../data/content.js'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}


function CodeComposition() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
     
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-accent/10 blur-3xl" />

      <div className="overflow-hidden rounded-xl border border-line bg-ink-700/80 shadow-2xl shadow-black/40 backdrop-blur">
        <div className="flex items-center gap-2 border-b border-line/70 bg-ink-600/70 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-cloud-400/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-cloud-400/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-cloud-400/40" />
          <span className="ml-2 font-mono text-[11px] text-cloud-400">
            BookController.java
          </span>
        </div>

        <pre className="overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-[1.7] text-cloud-200 sm:text-[13px]">
          <code>
            <span className="text-accent-slate">@RestController</span>
            {'\n'}
            <span className="text-accent-slate">@RequestMapping</span>
            <span className="text-cloud-400">(</span>
            <span className="text-accent-soft">"/api/books"</span>
            <span className="text-cloud-400">)</span>
            {'\n'}
            <span className="text-accent">class</span>{' '}
            <span className="text-cloud-100">BookController</span>{' '}
            <span className="text-cloud-400">{'{'}</span>
            {'\n\n'}
            {'  '}
            <span className="text-accent-slate">@GetMapping</span>
            {'\n'}
            {'  '}
            <span className="text-accent">List</span>
            <span className="text-cloud-400">&lt;</span>
            <span className="text-cloud-100">Book</span>
            <span className="text-cloud-400">&gt;</span>{' '}
            <span className="text-accent-soft">findAll</span>
            <span className="text-cloud-400">()</span>{' '}
            <span className="text-cloud-400">{'{'}</span>
            {'\n'}
            {'    '}
            <span className="text-accent">return</span>{' '}
            <span className="text-cloud-200">service</span>
            <span className="text-cloud-400">.</span>
            <span className="text-accent-soft">findAll</span>
            <span className="text-cloud-400">();</span>
            {'\n'}
            {'  '}
            <span className="text-cloud-400">{'}'}</span>
            {'\n\n'}
            {'  '}
            <span className="text-cloud-500/80">{'// retrieval-grounded answers'}</span>
            {'\n'}
            {'  '}
            <span className="text-accent-slate">@PostMapping</span>
            <span className="text-cloud-400">(</span>
            <span className="text-accent-soft">"/ask"</span>
            <span className="text-cloud-400">)</span>
            {'\n'}
            {'  '}
            <span className="text-cloud-100">Answer</span>{' '}
            <span className="text-accent-soft">ask</span>
            <span className="text-cloud-400">(</span>
            <span className="text-accent">String</span>{' '}
            <span className="text-cloud-200">query</span>
            <span className="text-cloud-400">)</span>{' '}
            <span className="text-cloud-400">{'{ ... }'}</span>
            {'\n'}
            <span className="text-cloud-400">{'}'}</span>
          </code>
        </pre>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-36">
      <div className="grid-texture pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div className="shell grid items-center gap-14 pb-20 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="eyebrow">{profile.supportingIdentity.split(' · ')[0]}</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 font-serif text-[2.6rem] font-medium leading-[1.04] tracking-tightest text-cloud-100 sm:text-6xl lg:text-[4.1rem]"
          >
            Building Backend Systems.
            <br />
            <span className="text-cloud-300">Exploring </span>
            <span className="text-accent">Intelligent</span>
            <span className="text-cloud-300"> Software.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-[15px] leading-relaxed text-cloud-300 sm:text-[17px]"
          >
            I'm Senbagarajan, a Computer Science Engineering student focused on
            Java backend development, full-stack applications, and AI-integrated
            solutions.
          </motion.p>

          {/* Tech stack strip */}
          <motion.ul
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[12px] text-cloud-300"
          >
            {heroStack.map((t, i) => (
              <li key={t} className="flex items-center gap-3">
                <span>{t}</span>
                {i < heroStack.length - 1 && (
                  <span className="text-accent/50">/</span>
                )}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink-900 transition-all hover:bg-accent-soft"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-600/50 px-6 py-3 text-sm font-medium text-cloud-200 transition-all hover:border-accent/50 hover:text-cloud-100"
            >
              <Github className="h-4 w-4" />
              GitHub Profile
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-600/50 px-6 py-3 text-sm font-medium text-cloud-200 transition-all hover:border-accent/50 hover:text-cloud-100"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        <CodeComposition />
      </div>
    </section>
  )
}
