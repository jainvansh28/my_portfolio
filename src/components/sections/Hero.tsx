import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Download, Eye } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="about"
      className="relative flex items-center"
      style={{ minHeight: '100vh', paddingTop: 100, paddingBottom: 80 }}
    >
      {/* Single subtle blob — reduced glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: '20%',
          right: '-5%',
          width: 480,
          height: 480,
          borderRadius: '50%',
          background: 'rgba(0,245,255,0.025)',
          filter: 'blur(90px)',
        }}
      />

      <div className="relative z-10 w-full">
        {/* Greeting badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.55 }}
          className="inline-flex items-center gap-2 mb-7 px-4 py-2 rounded-full text-xs font-medium"
          style={{
            background: 'rgba(0,245,255,0.07)',
            border: '1px solid rgba(0,245,255,0.2)',
            color: '#00f5ff',
            fontFamily: 'JetBrains Mono',
            letterSpacing: '0.04em',
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#00f5ff', boxShadow: '0 0 6px rgba(0,245,255,0.8)' }}
          />
          Hello World 👋 — Welcome to my Portfolio
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.65 }}
          style={{
            fontSize: 'clamp(36px, 5.5vw, 68px)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.08,
            marginBottom: 20,
          }}
        >
          <span style={{ color: '#e2e8f0' }}>Hi, I'm </span>
          <span style={{ color: '#00f5ff', textShadow: '0 0 30px rgba(0,245,255,0.3)' }}>Vansh Jain</span>
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.55 }}
          style={{ fontSize: 19, fontWeight: 500, marginBottom: 22, height: 36, letterSpacing: '-0.01em' }}
        >
          <span style={{ color: 'rgba(226,232,240,0.4)' }}>I'm a </span>
          <TypeAnimation
            sequence={[
              'AI Engineer', 2000,
              'Full Stack Developer', 2000,
              'Java Developer', 2000,
              'Machine Learning Enthusiast', 2500,
            ]}
            wrapper="span"
            speed={55}
            repeat={Infinity}
            style={{ color: '#00f5ff', fontFamily: 'JetBrains Mono', fontWeight: 600 }}
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.55 }}
          style={{
            fontSize: 17,
            lineHeight: 1.8,
            color: 'rgba(226,232,240,0.55)',
            marginBottom: 44,
            maxWidth: 520,
            fontWeight: 400,
            letterSpacing: '0.01em',
          }}
        >
          Final-year B.Tech (AI &amp; Data Science) student passionate about building
          full-stack applications and AI-powered solutions.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.55 }}
          className="flex flex-wrap items-center gap-4"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 font-semibold neon-btn shiny-btn"
            style={{
              padding: '14px 28px',
              borderRadius: 12,
              fontSize: 14,
              background: 'rgba(0,245,255,0.1)',
              border: '1px solid rgba(0,245,255,0.35)',
              color: '#00f5ff',
            }}
          >
            <Download size={16} />
            Download Resume
          </motion.a>

          <motion.button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 font-semibold shiny-btn"
            style={{
              padding: '14px 28px',
              borderRadius: 12,
              fontSize: 14,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: 'rgba(226,232,240,0.75)',
            }}
          >
            <Eye size={16} />
            View Projects
          </motion.button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.55 }}
          className="flex gap-10 flex-wrap"
          style={{ marginTop: 72 }}
        >
          {[
            { value: '100+', label: 'LeetCode Problems' },
            { value: '3+', label: 'Projects Built' },
            { value: '5+', label: 'Certifications' },
            { value: '8.0', label: 'CGPA' },
          ].map(({ value, label }) => (
            <div key={label}>
              <div style={{ fontSize: 26, fontWeight: 700, color: '#00f5ff', lineHeight: 1 }}>{value}</div>
              <div style={{ fontSize: 12, marginTop: 6, color: 'rgba(226,232,240,0.4)', letterSpacing: '0.04em', fontWeight: 500 }}>{label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
        style={{ left: 0 }}
      >
        <span style={{ fontSize: 11, fontFamily: 'JetBrains Mono', letterSpacing: '0.2em', color: 'rgba(0,245,255,0.35)', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="flex items-start justify-center"
          style={{
            width: 22,
            height: 36,
            borderRadius: 11,
            border: '1px solid rgba(0,245,255,0.18)',
            paddingTop: 6,
          }}
        >
          <div style={{ width: 4, height: 8, borderRadius: 2, background: '#00f5ff', opacity: 0.7 }} />
        </motion.div>
      </motion.div>
    </section>
  )
}
