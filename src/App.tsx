import { useState, useEffect } from 'react'
import LoadingScreen from './components/LoadingScreen'
import ParticleBackground from './components/ParticleBackground'
import MouseGlow from './components/MouseGlow'
import ScrollProgress from './components/ScrollProgress'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Resume from './components/sections/Resume'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'
import Certifications from './components/sections/Certifications'
import Achievements from './components/sections/Achievements'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'

const SECTIONS = ['about', 'resume', 'projects', 'skills', 'certifications', 'achievements', 'contact']

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2400)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isLoading) return
    const observers: IntersectionObserver[] = []

    SECTIONS.forEach(id => {
      const el = document.getElementById(id) || document.getElementById(id + '-detail')
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { threshold: 0.25, rootMargin: '-80px 0px -80px 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [isLoading])

  return (
    <div className="gradient-bg min-h-screen relative">
      <LoadingScreen isLoading={isLoading} />

      {!isLoading && (
        <>
          <ParticleBackground />
          <MouseGlow />
          <ScrollProgress />

          {/* Fixed left sidebar — 300px wide, positioned at left: 30px */}
          <Sidebar />

          {/* Navbar floats above everything */}
          <Navbar activeSection={activeSection} />

          {/* Main content pushed right to clear sidebar */}
          <main style={{ marginLeft: 380, maxWidth: 1100, marginRight: 'auto', paddingLeft: 40, paddingRight: 40 }}>
            <Hero />
            <About />
            <Resume />
            <Projects />
            <Skills />
            <Certifications />
            <Achievements />
            <Contact />
            <Footer />
          </main>
        </>
      )}
    </div>
  )
}
