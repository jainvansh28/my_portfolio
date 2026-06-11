import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionWrapper from '../SectionWrapper'
import SectionTitle from '../SectionTitle'

const skills = [
  { name: 'Java', level: 90, color: '#f59e0b' },
  { name: 'DSA', level: 88, color: '#00f5ff' },
  { name: 'Python', level: 85, color: '#3b82f6' },
  { name: 'Git & GitHub', level: 85, color: '#f97316' },
  { name: 'React', level: 82, color: '#61dafb' },
  { name: 'Spring Boot', level: 80, color: '#86efac' },
  { name: 'MySQL', level: 80, color: '#f472b6' },
  { name: 'JavaScript', level: 78, color: '#fbbf24' },
  { name: 'Machine Learning', level: 75, color: '#a855f7' },
  { name: 'Node.js', level: 75, color: '#4ade80' },
]

function SkillBar({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06, duration: 0.45 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 8, height: 8, borderRadius: '50%',
            background: skill.color,
            boxShadow: `0 0 5px ${skill.color}`,
          }} />
          <span style={{ fontSize: 14, fontWeight: 500, color: 'rgba(226,232,240,0.8)', letterSpacing: '-0.01em' }}>{skill.name}</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 700, color: skill.color, fontFamily: 'JetBrains Mono' }}>
          {skill.level}%
        </span>
      </div>
      <div style={{ height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ delay: index * 0.06 + 0.15, duration: 0.9, ease: 'easeOut' }}
          style={{
            height: '100%', borderRadius: 3,
            background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
            boxShadow: `0 0 8px ${skill.color}55`,
          }}
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const half = Math.ceil(skills.length / 2)
  const left = skills.slice(0, half)
  const right = skills.slice(half)

  return (
    <SectionWrapper id="skills">
      <SectionTitle title="Skills" subtitle="Technologies I work with" />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
        }}
      >
        {/* Left column */}
        <div
          className="glass rounded-2xl"
          style={{ padding: '32px 28px', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', flexDirection: 'column', gap: 28 }}
        >
          {left.map((s, i) => <SkillBar key={s.name} skill={s} index={i} />)}
        </div>
        {/* Right column */}
        <div
          className="glass rounded-2xl"
          style={{ padding: '32px 28px', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', flexDirection: 'column', gap: 28 }}
        >
          {right.map((s, i) => <SkillBar key={s.name} skill={s} index={i + half} />)}
        </div>
      </div>
    </SectionWrapper>
  )
}
