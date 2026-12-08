import { useState } from 'react'
import { profile, channels, projects } from '../data/content'
import Reveal from './Reveal'

export default function Footer({ onContact }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <footer className="px-3 pb-3 md:px-4 md:pb-4">
      {/* Inverted panel: dark on the light theme, light on the dark theme. */}
      <div className="relative overflow-hidden rounded-[28px] bg-ink px-6 pb-8 pt-20 text-paper md:px-12 md:pt-28">
        <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent opacity-20 blur-3xl" />
        <Reveal className="relative">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/60">Next chapter</p>
          <button
            type="button"
            onClick={onContact}
            className="group mt-4 flex items-end gap-4 text-left text-[clamp(3.5rem,13vw,12rem)] font-semibold leading-[0.85] tracking-tighter"
          >
            <span className="transition-colors duration-300 group-hover:text-accent">
              Let’s talk<span className="font-serif font-normal italic">.</span>
            </span>
            <span className="mb-3 hidden h-20 w-20 shrink-0 place-items-center rounded-full bg-accent text-coal transition-transform duration-500 group-hover:-rotate-45 md:grid lg:h-28 lg:w-28">
              <svg viewBox="0 0 24 24" className="h-8 w-8 lg:h-10 lg:w-10" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
          <div className="mt-10 flex flex-col gap-4 border-t border-paper/20 pt-6 md:flex-row md:items-center md:justify-between">
            <button type="button" onClick={copy} className="group flex items-center gap-3 text-left text-lg md:text-2xl">
              <span className="underline decoration-paper/30 underline-offset-[6px] transition-colors group-hover:decoration-accent">
                {profile.email}
              </span>
              <span className="rounded-full border border-paper/30 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-paper/70">
                {copied ? 'Copied ✓' : 'Copy'}
              </span>
            </button>
            <p className="font-mono text-xs uppercase tracking-widest text-paper/60">{profile.availability}</p>
          </div>
        </Reveal>

        <div className="relative mt-20 grid gap-10 text-sm md:grid-cols-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-paper/50">Sitemap</p>
            <ul className="mt-3 space-y-1">
              <li><a href="#work" className="hover:text-accent">Work</a></li>
              <li><a href="#about" className="hover:text-accent">About</a></li>
              <li><a href="#experience" className="hover:text-accent">Experience</a></li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-paper/50">Products</p>
            <ul className="mt-3 space-y-1">
              {projects
                .filter((p) => p.live)
                .map((p) => (
                  <li key={p.slug}>
                    <a href={p.live} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                      {p.title} ↗
                    </a>
                  </li>
                ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-paper/50">Channels</p>
            <ul className="mt-3 space-y-1">
              {channels.map((c) => (
                <li key={c.label}>
                  <a href={c.href} target="_blank" rel="noreferrer" className="hover:text-accent">
                    {c.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-paper/20 pt-6 font-mono text-xs text-paper/50">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location}</span>
          <a href="#top" className="hover:text-accent">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
