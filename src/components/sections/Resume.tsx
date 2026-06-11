import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Briefcase, MapPin, Calendar } from 'lucide-react'
import SectionWrapper from '../SectionWrapper'
import SectionTitle from '../SectionTitle'

const education = [
  {
    school: 'Pranveer Singh Institute of Technology, Kanpur',
    degree: 'B.Tech Artificial Intelligence & Data Science',
    period: '2023 – 2027',
    detail: 'CGPA: 8.0',
    icon: GraduationCap,
  },
  {
    school: 'Saraswati Vidya Mandir',
    degree: 'Intermediate (CBSE)',
    period: '2023',
    detail: '78.2%',
    icon: GraduationCap,
  },
  {
    school: 'Saraswati Vidya Mandir',
    degree: 'High School (CBSE)',
    period: '2021',
    detail: '85.6%',
    icon: GraduationCap,
  },
]

const experience = [
  {
    title: 'Artificial Intelligence Intern',
    company: 'Codec Technologies Pvt. Ltd.',
    period: 'March 2026 – April 2026',
    points: [
      'Machine Learning fundamentals',
      'Model training pipelines',
      'Data preprocessing',
      'Model evaluation',
      'Real-world AI projects',
    ],
    icon: Briefcase,
  },
]

function TimelineItem({
  item,
  index,
  isLeft,
  type,
}: {
  item: typeof education[0] | typeof experience[0]
  index: number
  isLeft: boolean
  type: 'edu' | 'exp'
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const hasPoints = 'points' in item

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6, ease: 'easeOut' }}
      className={`relative flex ${isLeft ? 'md:flex-row-reverse' : 'md:flex-row'} flex-col md:gap-8 mb-8`}
    >
      {/* Card */}
      <div className={`md:w-[46%] ${isLeft ? 'md:text-right' : ''}`}>
        <div className="glass rounded-2xl p-5 glass-hover group relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.4), transparent)' }} />

          <div className={`flex items-start gap-3 mb-3 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'rgba(0,245,255,0.1)',
                border: '1px solid rgba(0,245,255,0.2)',
              }}>
              <item.icon size={16} style={{ color: '#00f5ff' }} />
            </div>
            <div>
              <h3 className="font-bold text-sm" style={{ color: '#e2e8f0' }}>
                {'degree' in item ? item.degree : item.title}
              </h3>
              <p className="text-xs mt-0.5" style={{ color: 'rgba(0,245,255,0.8)' }}>
                {'school' in item ? item.school : (item as typeof experience[0]).company}
              </p>
            </div>
          </div>

          <div className={`flex items-center gap-3 text-xs mb-3 flex-wrap ${isLeft ? 'md:justify-end' : ''}`}
            style={{ color: 'rgba(226,232,240,0.45)' }}>
            <span className="flex items-center gap-1"><Calendar size={11} />{item.period}</span>
            {'detail' in item && item.detail && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(0,245,255,0.08)', color: '#00f5ff', border: '1px solid rgba(0,245,255,0.2)' }}>
                {item.detail}
              </span>
            )}
          </div>

          {hasPoints && (
            <ul className="space-y-1">
              {(item as typeof experience[0]).points.map(p => (
                <li key={p} className="flex items-center gap-2 text-xs"
                  style={{ color: 'rgba(226,232,240,0.55)' }}>
                  <span style={{ color: '#00f5ff', fontSize: 8 }}>▸</span> {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Center dot */}
      <div className="hidden md:flex w-[8%] items-center justify-center relative">
        <div className="w-4 h-4 rounded-full z-10 pulse-glow"
          style={{ background: '#00f5ff', border: '3px solid #0B1120', boxShadow: '0 0 15px rgba(0,245,255,0.6)' }} />
      </div>

      {/* Spacer */}
      <div className="hidden md:block md:w-[46%]" />
    </motion.div>
  )
}

function TimelineSection({ title, icon: Icon, items, type }: {
  title: string
  icon: typeof GraduationCap
  items: typeof education | typeof experience
  type: 'edu' | 'exp'
}) {
  return (
    <div className="mb-16">
      <div className="flex items-center gap-3 mb-8 justify-center">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'rgba(0,245,255,0.1)', border: '1px solid rgba(0,245,255,0.2)' }}>
          <Icon size={18} style={{ color: '#00f5ff' }} />
        </div>
        <h3 className="text-xl font-bold" style={{ color: '#e2e8f0' }}>{title}</h3>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Center line */}
        <div className="absolute hidden md:block left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
          style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,245,255,0.3), transparent)' }} />
        {items.map((item, i) => (
          <TimelineItem key={i} item={item} index={i} isLeft={i % 2 === 1} type={type} />
        ))}
      </div>
    </div>
  )
}

export default function Resume() {
  return (
    <SectionWrapper id="resume">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Resume" subtitle="My education and professional experience" />
        <TimelineSection title="Education" icon={GraduationCap} items={education} type="edu" />
        <TimelineSection title="Experience" icon={Briefcase} items={experience} type="exp" />
      </div>
    </SectionWrapper>
  )
}
