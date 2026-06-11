import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  isLoading: boolean
}

export default function LoadingScreen({ isLoading }: Props) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: '#0B1120' }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Blobs */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blob-anim"
            style={{ background: 'rgba(0,245,255,0.04)', filter: 'blur(60px)' }} />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blob-anim-delay"
            style={{ background: 'rgba(0,80,255,0.04)', filter: 'blur(80px)' }} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-8"
          >
            {/* Logo / initials */}
            <div className="relative">
              <div className="absolute inset-0 rounded-full blur-xl"
                style={{ background: 'rgba(0,245,255,0.3)' }} />
              <div className="relative w-20 h-20 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(0,80,255,0.15))',
                  border: '2px solid rgba(0,245,255,0.4)',
                }}>
                <span className="text-2xl font-black glow-text" style={{ color: '#00f5ff', fontFamily: 'JetBrains Mono' }}>VJ</span>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm font-mono tracking-[0.3em] uppercase mb-1"
                style={{ color: 'rgba(0,245,255,0.6)' }}>Initializing</p>
              <h2 className="text-xl font-bold" style={{ color: '#e2e8f0' }}>Vansh Jain</h2>
            </div>

            {/* Progress bar */}
            <div className="w-64 h-[2px] rounded-full overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.1)' }}>
              <div className="h-full rounded-full loading-bar scroll-progress" />
            </div>

            <p className="text-xs font-mono tracking-widest" style={{ color: 'rgba(0,245,255,0.4)' }}>
              LOADING PORTFOLIO...
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
