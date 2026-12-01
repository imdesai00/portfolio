import { lab } from '../data/content'
import Reveal from './Reveal'

// Steps of a pipeline as a chain of chips. A highlight runs through them in order
// (on hover, or continuously on touch screens; off with reduced motion).
function Flow({ steps }) {
  return (
    <ol className="mt-6 flex flex-wrap items-center gap-y-2" style={{ '--n': steps.length }} aria-label="Pipeline steps">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center">
          <span className="lab-step rounded-full border border-ink/15 bg-white/60 px-3 py-1.5 font-mono text-[11px] leading-none" style={{ '--i': i }}>
            {s}
          </span>
          {i < steps.length - 1 && <span aria-hidden="true" className="mx-1.5 h-px w-4 bg-ink/30" />}
        </li>
      ))}
    </ol>
  )
}

function LabCard({ item, i }) {
  return (
    <Reveal delay={(i % 2) * 120} className="h-full">
      <article className="lab-card flex h-full flex-col rounded-3xl border border-line p-6 transition-colors duration-300 hover:border-ink md:p-7">
        <div className="flex items-center justify-between font-mono text-xs text-mute">
          <span>{String(i + 1).padStart(2, '0')}</span>
          <span className="uppercase tracking-widest">{item.source}</span>
        </div>
        <h4 className="mt-4 text-xl font-semibold tracking-tight md:text-2xl">{item.title}</h4>
        <p className="mt-2 leading-relaxed text-mute">{item.text}</p>
        <Flow steps={item.flow} />
        <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-6 font-mono text-[11px] text-mute">
          {item.tools.map((t) => (
            <li key={t}>#{t.replace(/\s+/g, '')}</li>
          ))}
        </ul>
      </article>
    </Reveal>
  )
}

export default function Lab() {
  return (
    <div className="mt-24 border-t border-ink pt-8">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-mute">Automation lab</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Pipelines that run <span className="font-serif font-normal italic">on their own</span>
          </h3>
        </div>
        <p className="max-w-sm text-sm text-mute md:text-right">
          CI checks, data pipelines and deploys behind my projects. Hover one to watch it run.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {lab.map((l, i) => (
          <LabCard key={l.title} item={l} i={i} />
        ))}
      </div>
    </div>
  )
}
