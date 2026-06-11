import { motion } from 'framer-motion'
import { MapPin, Phone, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const contactItems = [
  { icon: MapPin, label: 'Kanpur, UP, India', href: '#' },
  { icon: Phone, label: '+91 9569458669', href: 'tel:+919569458669' },
  { icon: Mail, label: 'jainvansh6624@gmail.com', href: 'mailto:jainvansh6624@gmail.com' },
]

export default function Sidebar() {
  return (
    <motion.aside
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="hidden xl:block"
      style={{
        position: 'fixed',
        left: 30,
        top: '50%',
        transform: 'translateY(-50%)',
        width: 280,
        zIndex: 50,
      }}
    >
      <div
        style={{
          background: 'rgba(12, 19, 35, 0.85)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 20,
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
          padding: '20px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
          maxHeight: 'calc(100vh - 48px)',
          overflowY: 'auto',
        }}
      >

        {/* ── Profile image + name + role ── */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, paddingBottom: 14 }}>

          {/* Avatar */}
          <div style={{ position: 'relative' }}>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #0d2340 0%, #0a3060 100%)',
                border: '2px solid rgba(0,245,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                fontWeight: 800,
                color: '#00f5ff',
                fontFamily: 'JetBrains Mono',
                letterSpacing: '-0.02em',
                boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
              }}
            >
              VJ
            </div>
            {/* Online indicator */}
            <div
              style={{
                position: 'absolute',
                bottom: 2,
                right: 2,
                width: 11,
                height: 11,
                borderRadius: '50%',
                background: '#22c55e',
                border: '2px solid #0c1323',
              }}
            />
          </div>

          {/* Name */}
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.01em', lineHeight: 1.2, marginBottom: 5 }}>
              Vansh Jain
            </h2>
            {/* Role badge */}
            <span
              style={{
                display: 'inline-block',
                fontSize: 10,
                fontWeight: 600,
                fontFamily: 'JetBrains Mono',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '4px 10px',
                borderRadius: 6,
                background: 'rgba(0,245,255,0.07)',
                border: '1px solid rgba(0,245,255,0.18)',
                color: 'rgba(0,245,255,0.8)',
              }}
            >
              AI · Full Stack Dev
            </span>
          </div>
        </div>

        {/* ── Divider ── */}
        <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 12 }} />

        {/* ── Contact info ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9, paddingBottom: 12 }}>
          {contactItems.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              style={{ display: 'flex', alignItems: 'center', gap: 11, textDecoration: 'none', cursor: href === '#' ? 'default' : 'pointer' }}
              className="group"
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 7,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={13} style={{ color: 'rgba(0,245,255,0.65)' }} />
              </div>
              <span
                className="group-hover:text-slate-200 transition-colors truncate"
                style={{ fontSize: 13, color: 'rgba(226,232,240,0.55)', lineHeight: 1, maxWidth: 185 }}
              >
                {label}
              </span>
            </a>
          ))}
        </div>

        <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', marginBottom: 12 }} />

        {/* ── Social + available row ── */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: 8 }}>
            {[
              { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
              { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -1 }}
                whileTap={{ scale: 0.93 }}
                aria-label={label}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(226,232,240,0.5)',
                  cursor: 'pointer',
                }}
              >
                <Icon size={15} />
              </motion.a>
            ))}
          </div>

          {/* Available badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              padding: '5px 10px',
              borderRadius: 20,
              background: 'rgba(34,197,94,0.07)',
              border: '1px solid rgba(34,197,94,0.18)',
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: '#22c55e',
                boxShadow: '0 0 5px rgba(34,197,94,0.7)',
              }}
            />
            <span style={{ fontSize: 11, fontWeight: 500, color: 'rgba(134,239,172,0.85)', whiteSpace: 'nowrap' }}>
              Open to work
            </span>
          </div>
        </div>

      </div>
    </motion.aside>
  )
}
