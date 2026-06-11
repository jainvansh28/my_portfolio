import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2, Brain, Server, Trophy } from 'lucide-react'
import SectionWrapper from '../SectionWrapper'
import SectionTitle from '../SectionTitle'

const cards = [
  {
    icon: Code2,
    title: 'Full Stack Development',
    desc: 'Building scalable applications using React, Spring Boot and MySQL.',
    accent: 'rgba(0,245,255,0.12)',
    accentBorder: 'rgba(0,245,255,0.2)',
    iconColor: '#00f5ff',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    desc: 'Working with Scikit-learn, NLP and classification models.',
    accent: 'rgba(168,85,247,0.1)',
    accentBorder: 'rgba(168,85,247,0.2)',
    iconColor: '#a855f7',
  },
  {
    icon: Server,
    title: 'Backend Development',
    desc: 'REST APIs, Authentication and database integration.',
    accent: 'rgba(59,130,246,0.1)',
    accentBorder: 'rgba(59,130,246,0.2)',
    iconColor: '#3b82f6',
  },
  {
    icon: Trophy,
    title: 'DSA & Problem Solving',
    desc: 'Solved 100+ LeetCode problems using Java.',
    accent: 'rgba(245,158,11,0.1)',
    accentBorder: 'rgba(245,158,11,0.2)',
    iconColor: '#f59e0b',
  },
]

function AboutCard({ card, index }: { card: typeof cards[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.55, ease: 'easeOut' }}
      whileHover={{ y: -5 }}
      className="glass rounded-2xl glass-hover cursor-default group relative overflow-hidden"
      style={{ padding: 28 }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
        style={{ background: card.accent, border: `1px solid ${card.accentBorder}` }}
      >
        <card.icon size={22} style={{ color: card.iconColor }} />
      </div>
      <h3 style={{ fontSize: 15, fontWeight: 600, color: '#e2e8f0', marginBottom: 8, letterSpacing: '-0.01em' }}>{card.title}</h3>
      <p style={{ fontSize: 14, lineHeight: 1.75, color: 'rgba(226,232,240,0.55)', fontWeight: 400 }}>{card.desc}</p>
    </motion.div>
  )
}

export default function About() {
  return (
    <SectionWrapper id="about-detail">
      <SectionTitle title="About Me" />

      <p style={{ fontSize: 16, lineHeight: 1.85, color: 'rgba(226,232,240,0.62)', maxWidth: 680, marginBottom: 16, fontWeight: 400, letterSpacing: '0.01em' }}>
        I am a Final-year B.Tech (AI &amp; Data Science) student with hands-on experience
        building full-stack and ML-powered applications.
      </p>
      <p style={{ fontSize: 16, lineHeight: 1.85, color: 'rgba(226,232,240,0.62)', maxWidth: 680, marginBottom: 56, fontWeight: 400, letterSpacing: '0.01em' }}>
        Proficient in{' '}
        <span style={{ color: '#00f5ff', fontWeight: 500 }}>Java</span>,{' '}
        <span style={{ color: '#00f5ff', fontWeight: 500 }}>Python</span>,{' '}
        <span style={{ color: '#00f5ff', fontWeight: 500 }}>Spring Boot</span> and{' '}
        <span style={{ color: '#00f5ff', fontWeight: 500 }}>React</span>.
        Passionate about scalable software, machine learning and problem solving.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {cards.map((card, i) => <AboutCard key={card.title} card={card} index={i} />)}
      </div>
    </SectionWrapper>
  )
}
