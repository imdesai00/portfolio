import { useEffect, useState } from 'react'
import { profile } from '../data/content'
import Magnetic from './Magnetic'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
]

function useTheme() {
  const [theme, setTheme] = useState(() =>
    typeof document === 'undefined' ? 'light' : document.documentElement.dataset.theme || 'light',
  )
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#11110f' : '#f2efe8')
  }, [theme])
  const toggle = () =>
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem('theme', next)
      } catch {
        // storage blocked: the choice just won't persist
      }
      return next
    })
  return [theme, toggle]
}

function ThemeIcon({ dark }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {dark ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
        </>
      ) : (
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
      )}
    </svg>
  )
}

export default function Header({ onContact }) {
  const [scrolled, setScrolled] = useState(false)
  const [theme, toggleTheme] = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled ? 'border-b border-line bg-paper/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-[padding] duration-300 md:px-10 ${scrolled ? 'py-3' : 'py-5'}`}>
        <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink font-serif text-[13px] font-normal text-paper">
            {profile.initials}
          </span>
          {profile.name}
        </a>
        <nav className="flex items-center gap-2 text-sm md:gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="group relative hidden md:block">
              {l.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors hover:border-ink"
          >
            <ThemeIcon dark={theme === 'dark'} />
          </button>
          <Magnetic>
            <button
              onClick={onContact}
              className="rounded-full bg-ink px-4 py-1.5 text-paper transition-colors hover:bg-accent hover:text-coal"
            >
              Connect
            </button>
          </Magnetic>
        </nav>
      </div>
    </header>
  )
}
