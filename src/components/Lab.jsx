import { useEffect, useRef, useState } from 'react'
import { lab } from '../data/content'
import Reveal from './Reveal'

const STEP_MS = 800

// Runs the pipeline while the card is on screen: a packet moves down the steps,
// each one ticks when the packet passes, then the run reports "passed" and restarts.
function usePipeline(n) {
  const ref = useRef(null)
  const [at, setAt] = useState(-1) // -1 idle, 0..n-1 running, n passed
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduce) {
      setAt(n)
      return
    }
    const el = ref.current
    let timer
    let running = false
    const tick = (i) => {
      setAt(i)
      const wait = i === n ? STEP_MS * 3 : STEP_MS
      timer = setTimeout(() => tick(i >= n ? 0 : i + 1), wait)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !running) {
          running = true
          tick(0)
        } else if (!e.isIntersecting && running) {
          running = false
          clearTimeout(timer)
          setAt(-1)
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clearTimeout(timer)
    }
  }, [n, reduce])

  return [ref, at]
}

function Check() {
  return (
    <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M2.5 6.2 5 8.5l4.5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Pipeline({ steps, at }) {
  const n = steps.length
  const done = at >= n
  // Packet sits on the current step's dot; rows are equal height so the maths is simple.
  const pos = at < 0 ? 0 : Math.min(at, n - 1)
  return (
    <div className="relative mt-6">
      <ol className="relative" aria-label="Pipeline steps">
        <span aria-hidden="true" className="absolute bottom-[18px] left-[11px] top-[18px] w-px bg-line" />
        <span
          aria-hidden="true"
          className="absolute left-[11px] top-[18px] w-px origin-top bg-ink transition-[height] duration-700 ease-out"
          style={{ height: at < 0 ? 0 : `calc((100% - 36px) * ${pos / Math.max(n - 1, 1)})` }}
        />
        <span
          aria-hidden="true"
          className={`absolute left-[6px] h-[11px] w-[11px] rounded-full bg-accent shadow-[0_0_0_4px_rgb(255_90_31/0.25)] transition-[top,opacity] duration-700 ease-out ${
            at < 0 || done ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ top: `calc(13px + (100% - 36px) * ${pos / Math.max(n - 1, 1)})` }}
        />
        {steps.map((s, i) => {
          const passed = done || i < at
          const active = i === at
          return (
            <li key={s} className="relative flex h-9 items-center gap-3">
              <span
                className={`relative z-10 grid h-[23px] w-[23px] shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                  passed ? 'border-ink bg-ink text-paper' : active ? 'border-accent bg-paper' : 'border-line bg-paper'
                }`}
              >
                {passed && <Check />}
              </span>
              <span
                className={`font-mono text-xs transition-colors duration-300 ${active ? 'text-ink' : passed ? 'text-ink' : 'text-mute'}`}
              >
                {s}
              </span>
              {active && <span className="font-mono text-[10px] uppercase tracking-widest text-accent">running</span>}
            </li>
          )
        })}
      </ol>
      <p
        className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] transition-all duration-300 ${
          done ? 'border border-lime bg-lime text-coal' : 'border border-line text-mute'
        }`}
        aria-live="polite"
      >
        {done ? (
          <>
            <Check /> passed in {n} steps
          </>
        ) : at >= 0 ? (
          `step ${at + 1} of ${n}`
        ) : (
          'idle'
        )}
      </p>
    </div>
  )
}

function LabCard({ item, i }) {
  const [ref, at] = usePipeline(item.flow.length)
  return (
    <Reveal delay={(i % 2) * 120} className="h-full">
      <article ref={ref} className="flex h-full flex-col rounded-3xl border border-line p-6 transition-colors duration-300 hover:border-ink md:p-7">
        <div className="flex items-center justify-between font-mono text-xs text-mute">
          <span>{String(i + 1).padStart(2, '0')}</span>
          <span className="uppercase tracking-widest">{item.source}</span>
        </div>
        <h4 className="mt-4 text-xl font-semibold tracking-tight md:text-2xl">{item.title}</h4>
        <p className="mt-2 leading-relaxed text-mute">{item.text}</p>
        <Pipeline steps={item.flow} at={at} />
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
    <div className="mt-28 border-t border-ink pt-8">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-mute">Automation lab</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
            Pipelines that run <span className="font-serif font-normal italic">on their own</span>
          </h3>
        </div>
        <p className="max-w-sm text-sm text-mute md:text-right">
          CI checks, data pipelines and deploys behind my projects. Each one runs as you scroll past.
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
