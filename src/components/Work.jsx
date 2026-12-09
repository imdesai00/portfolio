import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { projects } from '../data/content'
import Reveal from './Reveal'
import Lab from './Lab'
import Shot from './Shot'
import ProjectArt from './ProjectArt'
import ProjectModal from './ProjectModal'

const cycle = ['bg-accent text-coal', 'bg-lime text-coal', 'bg-ink text-paper']
const fixedTone = { 'release-radar': 'bg-accent text-coal', 'e-xerox': 'bg-lime text-coal' }
export const toneOf = (p, i) => fixedTone[p.slug] || cycle[i % cycle.length]

const pad = (n) => String(n).padStart(2, '0')

/* ---- Founder products: full-width panels with parallax screenshots ---------- */

function Feature({ p, i, n, onOpen }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yMain = useTransform(scrollYProgress, [0, 1], [70, -70])
  const ySide = useTransform(scrollYProgress, [0, 1], [140, -120])
  const flip = n % 2 === 1
  const [main, side] = p.images

  return (
    <Reveal className="mb-6 md:mb-8">
      <article ref={ref} className={`relative isolate overflow-hidden rounded-[28px] ${toneOf(p, i)}`}>
        {/* The modal header morphs out of this block. */}
        <motion.div layoutId={`block-${p.slug}`} style={{ borderRadius: 28 }} className={`absolute inset-0 -z-10 ${toneOf(p, i)}`} />

        <div className="grid lg:grid-cols-12">
          <div className={`flex flex-col p-7 md:p-12 lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
              <span className="opacity-60">{pad(n + 1)}</span>
              <span className="h-px w-8 bg-current opacity-40" />
              <span>Founder</span>
              <span className="ml-auto">{p.year}</span>
            </p>
            <h3 className="mt-6 text-[clamp(2.75rem,6vw,5.5rem)] font-semibold leading-[0.9] tracking-tighter">{p.title}</h3>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest opacity-70">{p.kind}</p>
            <p className="mt-6 max-w-md text-lg leading-snug md:text-xl">{p.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {p.stack.slice(0, 6).map((s) => (
                <li key={s} className="rounded-full border border-current/25 px-3 py-1 font-mono text-[11px]">
                  {s}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-10">
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-coal px-5 py-2.5 text-sm font-medium text-chalk transition-transform hover:-translate-y-0.5"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inset-0 animate-ping rounded-full bg-lime opacity-70 motion-reduce:hidden" />
                    <span className="relative h-2 w-2 rounded-full bg-lime" />
                  </span>
                  Live · {p.live.replace('https://', '')} ↗
                </a>
              )}
              <button
                type="button"
                onClick={(e) => onOpen(i, e)}
                className="group inline-flex items-center gap-2 rounded-full border border-current/40 px-5 py-2.5 text-sm font-medium transition-colors hover:border-current"
              >
                Read the story
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>

          <div className={`relative min-h-[260px] sm:min-h-[380px] lg:col-span-7 lg:min-h-[560px] ${flip ? 'lg:order-1' : ''}`}>
            <motion.div
              style={{ y: yMain }}
              className={`absolute top-6 w-[92%] sm:w-[88%] lg:top-16 lg:w-[112%] ${flip ? 'right-6 lg:right-auto lg:-left-[8%]' : 'left-6 lg:left-4'}`}
            >
              <button type="button" onClick={(e) => onOpen(i, e)} aria-label={`Open ${p.title}`} className="block w-full">
                <Shot src={main.src} alt={main.alt} className="aspect-[16/10] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)]" />
              </button>
            </motion.div>
            {side && (
              <motion.div
                style={{ y: ySide }}
                className={`absolute bottom-[-6%] hidden w-[44%] lg:block ${flip ? 'right-10' : 'left-[-6%]'}`}
              >
                <Shot src={side.src} alt={side.alt} className="aspect-[16/10] shadow-[0_24px_60px_-16px_rgb(0_0_0/0.5)]" />
              </motion.div>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

/* ---- Everything else: an index with a cursor-following preview ------------ */

function Index({ items, onOpen }) {
  const [hover, setHover] = useState(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 28 })
  const sy = useSpring(y, { stiffness: 260, damping: 28 })

  const move = (e) => {
    x.set(e.clientX + 24)
    y.set(e.clientY - 120)
  }

  const current = hover === null ? null : items.find((it) => it.i === hover)

  return (
    <div className="mt-24" onMouseMove={move} onMouseLeave={() => setHover(null)}>
      <Reveal className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-ink pb-4">
        <h3 className="text-2xl font-semibold tracking-tight md:text-4xl">
          More <span className="font-serif font-normal italic">work</span>
        </h3>
        <p className="font-mono text-xs uppercase tracking-widest text-mute">{pad(items.length)} projects · company &amp; solo</p>
      </Reveal>

      <ul>
        {items.map(({ p, i }, k) => (
          <Reveal as="li" key={p.slug} delay={k * 40}>
            <button
              type="button"
              onClick={(e) => onOpen(i, e)}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(null)}
              aria-label={`Open details for ${p.title}`}
              className="group relative isolate grid w-full grid-cols-12 items-start gap-3 overflow-hidden border-b border-line py-5 text-left outline-none md:gap-6 md:py-7"
            >
              <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
              {/* Phones have no hover, so they get a thumbnail instead of the floating preview. */}
              <span className={`col-span-3 grid aspect-[4/3] place-items-center overflow-hidden rounded-xl md:hidden ${toneOf(p, i)}`}>
                <ProjectArt slug={p.slug} className="h-full w-full" />
              </span>
              <span className="hidden pt-2 font-mono text-xs text-mute transition-colors group-hover:text-paper/60 group-focus-visible:text-paper/60 md:col-span-1 md:block md:pl-3">
                {pad(i + 1)}
              </span>
              <span className="col-span-9 md:col-span-9">
                <span className="flex items-start justify-between gap-3">
                  <span className="block text-xl font-semibold leading-tight tracking-tight transition-[transform,color] duration-500 group-hover:translate-x-3 group-hover:text-paper group-focus-visible:text-paper md:text-3xl">
                    {p.title}
                  </span>
                  <span className="whitespace-nowrap pt-1 font-mono text-[11px] uppercase tracking-widest md:hidden">{p.year}</span>
                </span>
                <span className="mt-2 block max-w-2xl text-sm leading-snug text-mute transition-[transform,color] duration-500 group-hover:translate-x-3 group-hover:text-paper/80 group-focus-visible:text-paper/80 md:text-base">
                  {p.summary}
                </span>
                <span className="mt-2 block font-mono text-[11px] uppercase tracking-widest text-mute transition-[transform,color] duration-500 group-hover:translate-x-3 group-hover:text-paper/60 group-focus-visible:text-paper/60">
                  {[p.company, p.kind].filter(Boolean).join(' · ')}
                </span>
              </span>
              <span className="hidden whitespace-nowrap pt-2 pr-3 text-right font-mono text-xs uppercase tracking-widest transition-colors group-hover:text-paper group-focus-visible:text-paper md:col-span-2 md:block">
                {p.year}
              </span>
            </button>
          </Reveal>
        ))}
      </ul>

      {/* Floating preview, desktop pointers only. */}
      <motion.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-30 hidden [@media(hover:hover)]:md:block"
      >
        <AnimatePresence>
          {current && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: -2 }}
              exit={{ opacity: 0, scale: 0.85, rotate: 2 }}
              transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
              className={`h-[240px] w-[320px] overflow-hidden rounded-2xl shadow-[0_30px_70px_-20px_rgb(0_0_0/0.5)] ${toneOf(current.p, current.i)}`}
            >
              <ProjectArt key={current.p.slug} slug={current.p.slug} className="h-full w-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default function Work() {
  const [active, setActive] = useState(null) // index of the open project
  const [origin, setOrigin] = useState(null) // slug of the block it opened from
  const [byKeyboard, setByKeyboard] = useState(false) // keyboard opens get focus back on close
  const n = projects.length

  const open = useCallback((i, e) => {
    setByKeyboard(e?.detail === 0)
    setOrigin(projects[i].slug)
    setActive(i)
  }, [])
  const close = useCallback(() => setActive(null), [])
  const next = useCallback(() => setActive((a) => (a === null ? a : (a + 1) % n)), [n])
  const prev = useCallback(() => setActive((a) => (a === null ? a : (a - 1 + n) % n)), [n])

  const indexed = projects.map((p, i) => ({ p, i }))
  const featured = indexed.filter(({ p }) => p.founder && p.images?.length)
  const rest = indexed.filter(({ p }) => !(p.founder && p.images?.length))

  const p = active === null ? null : projects[active]

  return (
    <section id="work" className="px-5 pb-16 pt-20 md:px-10 md:pb-20 md:pt-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Selected <span className="font-serif font-normal italic">work</span>
          </h2>
          <p className="max-w-xs text-sm text-mute md:text-right">
            Two products I founded and run, then the systems I built for transport and mobility clients.
          </p>
        </Reveal>

        {featured.map(({ p: fp, i }, k) => (
          <Feature key={fp.slug} p={fp} i={i} n={k} onOpen={open} />
        ))}

        <Index items={rest} onOpen={open} />

        <Lab />
      </div>

      <AnimatePresence>
        {p && (
          <ProjectModal
            key="project-modal"
            project={p}
            tone={toneOf(p, active)}
            index={active}
            total={n}
            originSlug={origin}
            restoreFocus={byKeyboard}
            prev={projects[(active - 1 + n) % n]}
            next={projects[(active + 1) % n]}
            onPrev={prev}
            onNext={next}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
