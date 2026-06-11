import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award } from 'lucide-react'
import SectionWrapper from '../SectionWrapper'
import SectionTitle from '../SectionTitle'

const certs = [
  { name: 'Salesforce Certified Agentforce Specialist', issuer: 'Salesforce', icon: '☁️', color: '#00a1e0' },
  { name: 'Deloitte Data Analytics Job Simulation', issuer: 'Deloitte', icon: '📊', color: '#86c442' },
  { name: 'Generative AI', issuer: 'Physics Wallah', icon: '🤖', color: '#a855f7' },
  { name: 'Programming with Infosys Springboard', issuer: 'Infosys', icon: '💡', color: '#4f8ef7' },
  { name: 'O Level Computer Applications', issuer: 'NIELIT', icon: '🖥️', color: '#f59e0b' },
]

function CertCard({ cert, index }: { cert: typeof certs[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.09, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="glass glass-hover rounded-2xl group relative overflow-hidden"
      style={{
        padding: '24px 24px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: 18,
        border: '1px solid rgba(255,255,255,0.07)',
        transition: 'all 0.25s ease',
      }}
    >
      {/* Top accent */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: `linear-gradient(90deg, transparent, ${cert.color}55, transparent)`,
      }} />

      {/* Icon */}
      <div style={{
        width: 52, height: 52, borderRadius: 14, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 24,
        background: `${cert.color}12`,
        border: `1px solid ${cert.color}28`,
      }}>
        {cert.icon}
      </div>

      {/* Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0', marginBottom: 7, lineHeight: 1.55, letterSpacing: '-0.005em' }}>
          {cert.name}
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Award size={12} style={{ color: cert.color, flexShrink: 0 }} />
          <span style={{ fontSize: 12, fontWeight: 500, color: cert.color, letterSpacing: '0.01em' }}>{cert.issuer}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Certifications() {
  return (
    <SectionWrapper id="certifications">
      <SectionTitle title="Certifications" subtitle="Credentials and recognitions" />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 20,
          alignItems: 'stretch',
        }}
      >
        {certs.map((c, i) => <CertCard key={c.name} cert={c} index={i} />)}
      </div>
    </SectionWrapper>
  )
}
