import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import Header from './components/Header'
import Hero from './components/Hero'
import Work from './components/Work'
import About from './components/About'
import Experience from './components/Experience'
import Footer from './components/Footer'
import ContactPanel from './components/ContactPanel'
import ScrollProgress from './components/ScrollProgress'
import { startSmoothScroll, lockScroll, unlockScroll } from './lib/smooth'

export default function App() {
  const [contactOpen, setContactOpen] = useState(false)
  const open = useCallback(() => setContactOpen(true), [])
  const close = useCallback(() => setContactOpen(false), [])

  useEffect(() => startSmoothScroll(), [])
  useEffect(() => {
    contactOpen ? lockScroll() : unlockScroll()
  }, [contactOpen])

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Header onContact={open} />
      <main>
        <Hero ready />
        <Work />
        <About />
        <Experience />
      </main>
      <Footer onContact={open} />
      <ContactPanel open={contactOpen} onClose={close} />
    </MotionConfig>
  )
}
