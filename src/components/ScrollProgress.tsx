import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement
      const scrolled = el.scrollTop
      const total = el.scrollHeight - el.clientHeight
      setProgress(total > 0 ? (scrolled / total) * 100 : 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-[1000] h-[3px]"
      style={{ background: 'rgba(255,255,255,0.05)' }}>
      <motion.div
        className="h-full scroll-progress"
        style={{ width: `${progress}%` }}
        transition={{ duration: 0 }}
      />
    </div>
  )
}
