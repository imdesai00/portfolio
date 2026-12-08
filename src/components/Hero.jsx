import { motion, useScroll, useTransform } from 'motion/react'
import { profile } from '../data/content'
import Magnetic from './Magnetic'
import SystemDiagram from './SystemDiagram'

const ease = [0.2, 0.7, 0.2, 1]

export default function Hero({ ready }) {
  // Scroll parallax for the headline.
  const { scrollY } = useScroll()
  const headY = useTransform(scrollY, [0, 700], [0, -90])
  const fade = useTransform(scrollY, [0, 600], [1, 0.25])

  const lines = profile.headline.map((l) => l.split(' '))
  let wordIndex = 0

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-end px-5 pb-14 pt-28 md:px-10"
    >
      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
          className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-mute"
        >
          <span className="h-px w-8 bg-mute" />
          {profile.name} · {profile.role} · {profile.location}
        </motion.div>

        <motion.h1
          style={{ y: headY, opacity: fade }}
          className="text-[clamp(3rem,10.5vw,10rem)] font-semibold leading-[0.92] tracking-tighter"
        >
          {lines.map((words, li) => (
            <span key={li} className={`block ${li === lines.length - 1 ? 'font-serif font-normal italic' : ''}`}>
              {words.map((w, wi) => {
                const idx = wordIndex++
                return (
                  <span key={wi} className="mr-[0.22em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                    <motion.span
                      className="inline-block"
                      initial={{ y: '115%', rotate: 4 }}
                      animate={ready ? { y: 0, rotate: 0 } : {}}
                      transition={{ delay: 0.08 * idx, duration: 0.9, ease }}
                    >
                      {w}
                    </motion.span>
                  </span>
                )
              })}
            </span>
          ))}
        </motion.h1>

        <div className="mt-12 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.8, ease }}
            className="max-w-md"
          >
            <p className="text-lg leading-snug text-ink/80">{profile.intro}</p>
            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-mute">{profile.availability}</p>
            <div className="mt-6 flex gap-3 text-sm font-medium">
              <Magnetic>
                <a href="#work" className="block rounded-full bg-ink px-5 py-2 text-paper transition-colors hover:bg-accent hover:text-coal">
                  View work
                </a>
              </Magnetic>
              <Magnetic>
                <a href={profile.resumeUrl} download className="block rounded-full border border-ink px-5 py-2 transition-colors hover:bg-lime hover:text-coal hover:text-coal">
                  Résumé PDF ↓
                </a>
              </Magnetic>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.9, duration: 0.8, ease }}
          >
            <SystemDiagram />
          </motion.div>
        </div>

      </div>
    </section>
  )
}
