import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const TABS = ['About', 'Resume', 'Projects', 'Skills', 'Certifications', 'Achievements', 'Contact']

interface Props {
  activeSection: string
}

export default function Navbar({ activeSection }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase()) || document.getElementById(id.toLowerCase() + '-detail')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMobileOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -56, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, delay: 0.15 }}
      style={{
        position: 'fixed',
        top: 16,
        left: 380,
        right: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'flex-start',
        paddingLeft: 40,
        paddingRight: 40,
        pointerEvents: 'none',
      }}
    >
      {/* Desktop pill nav */}
      <div
        className="glass hidden xl:flex"
        style={{
          pointerEvents: 'all',
          borderRadius: 14,
          padding: '8px 10px',
          alignItems: 'center',
          gap: 2,
          border: scrolled ? '1px solid rgba(0,245,255,0.18)' : '1px solid rgba(255,255,255,0.08)',
          boxShadow: scrolled ? '0 8px 32px rgba(0,0,0,0.45)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        {TABS.map(tab => {
          const isActive = activeSection === tab.toLowerCase() || (activeSection === 'about' && tab === 'About')
          return (
            <motion.button
              key={tab}
              onClick={() => scrollTo(tab)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                position: 'relative',
                padding: '7px 14px',
                borderRadius: 9,
                fontSize: 13,
                fontWeight: 500,
                background: isActive ? 'rgba(0,245,255,0.09)' : 'transparent',
                color: isActive ? '#00f5ff' : 'rgba(226,232,240,0.55)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              {tab}
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  style={{
                    position: 'absolute',
                    bottom: 3,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    height: 2,
                    width: '55%',
                    borderRadius: 1,
                    background: '#00f5ff',
                    boxShadow: '0 0 6px rgba(0,245,255,0.6)',
                  }}
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Mobile toggle button */}
      <div
        className="xl:hidden flex items-center justify-between w-full"
        style={{ pointerEvents: 'all' }}
      >
        <div
          className="glass"
          style={{ borderRadius: 12, padding: '8px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
        >
          <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 800, color: '#00f5ff', fontSize: 15 }}>VJ</span>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: '#00f5ff' }}
            aria-label="Toggle menu"
          >
            <div style={{ width: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[0, 1, 2].map(i => (
                <span
                  key={i}
                  style={{
                    display: 'block',
                    height: 2,
                    background: '#00f5ff',
                    borderRadius: 1,
                    transition: 'all 0.2s',
                    transform: mobileOpen
                      ? i === 0 ? 'rotate(45deg) translate(4px, 4px)'
                        : i === 1 ? 'scaleX(0)'
                        : 'rotate(-45deg) translate(4px, -4px)'
                      : 'none',
                    opacity: mobileOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="glass xl:hidden"
          style={{
            position: 'absolute',
            top: 56,
            left: 0,
            right: 0,
            borderRadius: 14,
            padding: '8px',
            pointerEvents: 'all',
            zIndex: 200,
          }}
        >
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => scrollTo(tab)}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '10px 16px',
                borderRadius: 9,
                fontSize: 14,
                fontWeight: 500,
                background: activeSection === tab.toLowerCase() ? 'rgba(0,245,255,0.08)' : 'transparent',
                color: activeSection === tab.toLowerCase() ? '#00f5ff' : 'rgba(226,232,240,0.65)',
                border: 'none',
                cursor: 'pointer',
                display: 'block',
              }}
            >
              {tab}
            </button>
          ))}
        </motion.div>
      )}
    </motion.nav>
  )
}
