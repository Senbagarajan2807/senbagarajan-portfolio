import Reveal from './Reveal.jsx'
export default function SectionHeading({ eyebrow, index, title, lede }) {
  return (
    <div className="max-w-2xl">
      <Reveal>
        <div className="flex items-center justify-between">
          <span className="eyebrow">{eyebrow}</span>
          {index && (
            <span className="font-mono text-xs text-cloud-400">{index}</span>
          )}
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-6 font-serif text-3xl font-medium leading-[1.1] tracking-tightest text-cloud-100 sm:text-4xl md:text-[2.75rem]">
          {title}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-[15px] leading-relaxed text-cloud-300 sm:text-base">
            {lede}
          </p>
        </Reveal>
      )}
    </div>
  )
}
