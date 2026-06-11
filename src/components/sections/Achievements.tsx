import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap, Globe, Brain, Lightbulb, Users, TrendingUp } from 'lucide-react'
import SectionWrapper from '../SectionWrapper'
import SectionTitle from '../SectionTitle'

const achievements = [
  { icon: Zap, title: '100+ LeetCode Problems Solved', desc: 'Consistent competitive programming practice in Java with focus on DSA.', color: '#f59e0b', badge: 'Coder' },
  { icon: Globe, title: 'WorldQuant Bronze Level', desc: 'Achieved Bronze level in WorldQuant quantitative finance challenges.', color: '#00f5ff', badge: 'Finance' },
  { icon: Brain, title: 'Problem Solving', desc: 'Strong analytical and algorithmic thinking through competitive coding.', color: '#a855f7', badge: 'Skill' },
  { icon: Lightbulb, title: 'Analytical Thinking', desc: 'Breaking complex problems into modular, scalable solutions.', color: '#3b82f6', badge: 'Mindset' },
  { icon: Users, title: 'Team Collaboration', desc: 'Effective communicator with experience in collaborative development.', color: '#ec4899', badge: 'Soft Skill' },
  { icon: TrendingUp, title: 'Self-Motivated Learner', desc: 'Continuously upskilling in AI, ML and full-stack development.', color: '#4ade80', badge: 'Growth' },
]

function AchievementCard({ item, index }: { item: typeof achievements[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.09, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="glass glass-hover group relative overflow-hidden rounded-2xl"
      style={{
        padding: '24px 22px',
        border: '1px solid rgba(255,255,255,0.07)',
        transition: 'all 0.25s ease',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: `${item.color}12`, border: `1px solid ${item.color}28`,
        }}>
          <item.icon size={20} style={{ color: item.color }} />
        </div>
        <span style={{
          fontSize: 11, fontWeight: 600, fontFamily: 'JetBrains Mono',
          padding: '3px 9px', borderRadius: 6,
          background: `${item.color}10`, border: `1px solid ${item.color}25`,
          color: item.color,
        }}>
          {item.badge}
        </span>
      </div>

      <h3 style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0', marginBottom: 7, lineHeight: 1.55, letterSpacing: '-0.005em' }}>
        {item.title}
      </h3>
      <p style={{ fontSize: 13, lineHeight: 1.75, color: 'rgba(226,232,240,0.52)', flex: 1, fontWeight: 400 }}>{item.desc}</p>
    </motion.div>
  )
}

export default function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <SectionTitle title="Achievements" subtitle="Milestones and recognitions" />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 20,
          alignItems: 'stretch',
        }}
      >
        {achievements.map((a, i) => <AchievementCard key={a.title} item={a} index={i} />)}
      </div>
    </SectionWrapper>
  )
}
