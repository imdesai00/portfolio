import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { experience, education } from '../data/content'
import Reveal from './Reveal'

export default function Experience() {
  // The timeline rail fills as you scroll through it.
  const rail = useRef(null)
  const { scrollYProgress } = useScroll({ target: rail, offset: ['start 75%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })

  return (
    <section id="experience" className="px-5 pb-20 pt-20 md:px-10 md:pb-24 md:pt-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            The <span className="font-serif font-normal italic">path</span> so far
          </h2>
        </Reveal>

        <ol ref={rail} className="relative mt-14 border-t border-ink pl-9 md:pl-14">
          <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:left-[11px]" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: fill }}
            className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-accent md:left-[11px]"
          />
          {experience.map((e, i) => (
            <Reveal as="li" key={e.role + e.period} delay={i * 80} className="relative grid gap-2 border-b border-line py-8 md:grid-cols-12 md:gap-6">
              <span
                aria-hidden="true"
                className={`absolute -left-9 top-9 grid h-[15px] w-[15px] place-items-center rounded-full border-2 md:-left-14 md:h-[23px] md:w-[23px] ${
                  i === 0 ? 'border-accent bg-accent' : 'border-ink bg-paper'
                }`}
              >
                {i === 0 && <span className="blink h-1.5 w-1.5 rounded-full bg-coal" />}
              </span>
              <p className="font-mono text-xs uppercase tracking-widest text-mute md:col-span-3 md:pt-1">{e.period}</p>
              <div className="md:col-span-4">
                <h3 className="text-xl font-semibold tracking-tight">{e.role}</h3>
                {e.url ? (
                  <a href={e.url} target="_blank" rel="noreferrer" className="text-mute underline decoration-line underline-offset-4 hover:text-ink">
                    {e.org} ↗
                  </a>
                ) : (
                  <p className="text-mute">{e.org}</p>
                )}
              </div>
              <p className="max-w-md md:col-span-5">{e.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mx-auto mt-20 max-w-7xl">
        <Reveal>
          <h3 className="font-mono text-xs uppercase tracking-widest text-mute">Education</h3>
        </Reveal>
        <ul className="mt-4 border-t border-ink">
          {education.map((e) => (
            <Reveal as="li" key={e.degree} className="grid gap-1 border-b border-line py-5 md:grid-cols-12 md:gap-6">
              <p className="font-semibold tracking-tight md:col-span-5">{e.degree}</p>
              <p className="text-mute md:col-span-5">{e.school}</p>
              <p className="font-mono text-xs uppercase tracking-widest text-mute md:col-span-2 md:text-right">{e.score}</p>
            </Reveal>
          ))}
        </ul>
      </div>

    </section>
  )
}
