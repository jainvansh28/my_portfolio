import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer
      className="relative z-10"
      style={{
        marginTop: 100,
        paddingTop: 32,
        paddingBottom: 40,
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'rgba(226,232,240,0.35)' }}>
          <span style={{ fontFamily: 'JetBrains Mono', fontWeight: 800, color: '#00f5ff', fontSize: 14 }}>VJ</span>
          <span>•</span>
          <span>Vansh Jain — AI & Full Stack Developer</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'rgba(226,232,240,0.3)' }}>
          Built with <Heart size={11} style={{ color: '#00f5ff', margin: '0 3px' }} fill="#00f5ff" /> React + Vite + Tailwind
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {[
            { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
            { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, color: '#00f5ff' }}
              style={{ color: 'rgba(226,232,240,0.35)', transition: 'color 0.2s' }}
              aria-label={label}
            >
              <Icon size={16} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  )
}
