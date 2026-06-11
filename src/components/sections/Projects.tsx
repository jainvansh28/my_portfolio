import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { FaGithub as Github } from 'react-icons/fa'
import SectionWrapper from '../SectionWrapper'
import SectionTitle from '../SectionTitle'

const projects = [
  {
    title: 'SheShield AI',
    description:
      'Built an AI-powered crime analytics platform predicting area safety scores. Implemented dashboard, NLP chatbot and route optimization engine.',
    tech: ['Python', 'Scikit-learn', 'NLP', 'Machine Learning', 'Dijkstra'],
    color: '#00f5ff',
    icon: '🛡️',
    github: '#',
    live: '#',
    num: '01',
  },
  {
    title: 'Smart Expense Analyzer',
    description:
      'Built a full-stack expense management application with authentication and ML-based expense prediction.',
    tech: ['Spring Boot', 'React', 'MySQL'],
    color: '#a855f7',
    icon: '💹',
    github: '#',
    live: '#',
    num: '02',
  },
  {
    title: 'Restaurant Ordering System',
    description:
      'Developed a complete food ordering platform with cart, menu and order tracking.',
    tech: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    color: '#f59e0b',
    icon: '🍽️',
    github: '#',
    live: '#',
    num: '03',
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  const bannerBg =
    project.color === '#00f5ff'
      ? 'rgba(0,60,90,0.6)'
      : project.color === '#a855f7'
      ? 'rgba(60,0,90,0.6)'
      : 'rgba(90,60,0,0.6)'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.13, duration: 0.55, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="glass rounded-2xl overflow-hidden group flex flex-col"
      style={{
        transition: 'box-shadow 0.3s ease, transform 0.3s ease',
        cursor: 'default',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      {/* Banner */}
      <div
        style={{
          height: 160,
          background: `linear-gradient(135deg, ${bannerBg}, rgba(11,17,32,0.9))`,
          position: 'relative',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {/* Top accent line */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 1,
          background: `linear-gradient(90deg, transparent, ${project.color}66, transparent)`,
        }} />
        {/* Grid pattern */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.08,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }} />
        {/* Emoji */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 52, opacity: 0.22,
          transition: 'opacity 0.3s',
        }}
          className="group-hover:opacity-30"
        >
          {project.icon}
        </div>
        {/* Number badge */}
        <div style={{
          position: 'absolute', top: 14, right: 14,
          fontSize: 11, fontWeight: 800, fontFamily: 'JetBrains Mono',
          padding: '4px 10px', borderRadius: 7,
          background: 'rgba(0,0,0,0.45)',
          color: project.color,
          border: `1px solid ${project.color}33`,
        }}>
          {project.num}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '24px 24px 20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{ fontSize: 16, fontWeight: 600, color: '#e2e8f0', marginBottom: 8, letterSpacing: '-0.01em' }}>{project.title}</h3>
        <p style={{ fontSize: 13, lineHeight: 1.8, color: 'rgba(226,232,240,0.58)', flex: 1, marginBottom: 18, fontWeight: 400 }}>
          {project.description}
        </p>

        {/* Tech badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
          {project.tech.map(t => (
            <span
              key={t}
              style={{
                fontSize: 11, fontWeight: 600, fontFamily: 'JetBrains Mono',
                padding: '4px 10px', borderRadius: 6,
                background: `${project.color}10`,
                border: `1px solid ${project.color}28`,
                color: project.color,
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 10 }}>
          <motion.a
            href={project.github}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 7, padding: '10px 0', borderRadius: 10, fontSize: 13, fontWeight: 600,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(226,232,240,0.65)',
              cursor: 'pointer',
            }}
          >
            <Github size={14} /> GitHub
          </motion.a>
          <motion.a
            href={project.live}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="neon-btn"
            style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 7, padding: '10px 0', borderRadius: 10, fontSize: 13, fontWeight: 600,
              background: `${project.color}0f`,
              border: `1px solid ${project.color}33`,
              color: project.color,
              cursor: 'pointer',
            }}
          >
            <ExternalLink size={14} /> Live Demo
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <SectionTitle title="Projects" subtitle="Things I've built with passion" />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
          alignItems: 'stretch',
        }}
      >
        {projects.map((p, i) => <ProjectCard key={p.title} project={p} index={i} />)}
      </div>
    </SectionWrapper>
  )
}
