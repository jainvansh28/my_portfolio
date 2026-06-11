import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, Mail, Phone, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import SectionWrapper from '../SectionWrapper'
import SectionTitle from '../SectionTitle'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '13px 16px',
    borderRadius: 10,
    fontSize: 14,
    outline: 'none',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#e2e8f0',
    fontFamily: 'Inter, sans-serif',
    transition: 'border-color 0.2s',
  }

  return (
    <SectionWrapper id="contact">
      <SectionTitle title="Contact" subtitle="Let's build something together" />

      <div
        ref={ref}
        style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 48, alignItems: 'start' }}
      >
        {/* Left — info */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          <h3 style={{ fontSize: 20, fontWeight: 600, color: '#e2e8f0', marginBottom: 12, letterSpacing: '-0.015em' }}>Get In Touch</h3>
          <p style={{ fontSize: 15, lineHeight: 1.8, color: 'rgba(226,232,240,0.52)', marginBottom: 36, fontWeight: 400 }}>
            I'm currently open to internships, freelance work and collaborations.
            Feel free to reach out — I'll get back to you fast.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginBottom: 32 }}>
            {[
              { icon: Mail, label: 'jainvansh6624@gmail.com', href: 'mailto:jainvansh6624@gmail.com' },
              { icon: Phone, label: '+91 9569458669', href: 'tel:+919569458669' },
              { icon: MapPin, label: 'Kanpur, Uttar Pradesh, India', href: '#' },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                style={{ display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none' }}
                className="group"
              >
                <div style={{
                  width: 42, height: 42, borderRadius: 10, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(0,245,255,0.07)', border: '1px solid rgba(0,245,255,0.15)',
                }}>
                  <Icon size={16} style={{ color: '#00f5ff' }} />
                </div>
                <span
                  className="group-hover:text-cyan-300 transition-colors"
                  style={{ fontSize: 14, color: 'rgba(226,232,240,0.6)', fontWeight: 400, letterSpacing: '0.005em' }}
                >
                  {label}
                </span>
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            {[
              { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
              { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                aria-label={label}
                style={{
                  width: 44, height: 44, borderRadius: 11,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(226,232,240,0.6)',
                }}
              >
                <Icon size={17} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right — form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <form
            onSubmit={handleSubmit}
            className="glass rounded-2xl"
            style={{ padding: '32px 28px', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', flexDirection: 'column', gap: 16 }}
          >
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              required
              style={inputStyle}
              onFocus={e => (e.target.style.borderColor = 'rgba(0,245,255,0.4)')}
              onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
            />
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              required
              style={inputStyle}
              onFocus={e => (e.target.style.borderColor = 'rgba(0,245,255,0.4)')}
              onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              required
              style={{ ...inputStyle, resize: 'none' }}
              onFocus={e => (e.target.style.borderColor = 'rgba(0,245,255,0.4)')}
              onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.1)')}
            />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="neon-btn shiny-btn"
              style={{
                width: '100%',
                padding: '14px 0',
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 600,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                background: sent ? 'rgba(34,197,94,0.1)' : 'rgba(0,245,255,0.1)',
                border: sent ? '1px solid rgba(34,197,94,0.35)' : '1px solid rgba(0,245,255,0.3)',
                color: sent ? '#86efac' : '#00f5ff',
                cursor: 'pointer',
              }}
            >
              {sent ? <>&#10003; Message Sent!</> : <><Send size={15} /> Send Message</>}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
