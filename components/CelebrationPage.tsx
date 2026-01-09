'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useMemo, useEffect, useState } from 'react'
import Image from 'next/image'

type Particle = {
  x0: number
  x1: number
  duration: number
  delay: number
  size: number
  opacity: number
}

type Heart = {
  x0: number
  delay: number
  duration: number
  size: number
}

interface CelebrationPageProps {
  onClose: () => void
  onRestart?: () => void
}

export default function CelebrationPage({ onClose, onRestart }: CelebrationPageProps) {
  const [showMessage, setShowMessage] = useState(false)
  const [showPhoto, setShowPhoto] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 })
  const [particles, setParticles] = useState<Particle[]>([])
  const [hearts, setHearts] = useState<Heart[]>([])

  useEffect(() => {
    setMounted(true)
    setDimensions({ width: window.innerWidth, height: window.innerHeight })

    // Pre-generate particles/hearts only on client to avoid hydration mismatch
    const p: Particle[] = Array.from({ length: 36 }).map(() => ({
      x0: Math.random() * window.innerWidth,
      x1: Math.random() * window.innerWidth,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
      size: Math.random() * 6 + 2,
      opacity: Math.random() * 0.4 + 0.6,
    }))

    const h: Heart[] = Array.from({ length: 12 }).map(() => ({
      x0: Math.random() * window.innerWidth,
      delay: Math.random() * 2,
      duration: Math.random() * 3 + 2,
      size: Math.random() * 16 + 14,
    }))

    setParticles(p)
    setHearts(h)

    const t1 = window.setTimeout(() => setShowPhoto(true), 700)
    const t2 = window.setTimeout(() => setShowMessage(true), 1400)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [])

  const yearText = useMemo(() => '22', [])

  return (
    <div className="fixed inset-0 w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-900 via-purple-900 to-deep-purple-950 z-50">
      {/* Confetti-like particles */}
      <div className="absolute inset-0 overflow-hidden">
        {mounted &&
          particles.map((p, i) => (
            <motion.div
              key={i}
              className="absolute bg-pink-300 rounded-full"
              style={{ width: p.size, height: p.size, opacity: p.opacity }}
              initial={{ x: p.x0, y: -20 }}
              animate={{ y: dimensions.height + 30, x: p.x1, opacity: [0, p.opacity, p.opacity, 0] }}
              transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
            />
          ))}
      </div>

      <div className="relative z-10 text-center space-y-8 px-4 max-w-2xl">
        {/* Birthday Photo */}
        <motion.div
          className="relative mx-auto"
          initial={{ scale: 0, rotate: -180 }}
          animate={showPhoto ? { scale: 1, rotate: 0 } : {}}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-pink-400 shadow-2xl shadow-pink-500/50">
            <Image
              src="/photos/image.jpg"
              alt="Birthday Girl"
              fill
              className="object-cover"
              quality={90}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent" />
          </div>
          <motion.div
            className="absolute -top-4 -right-4 text-6xl"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🎂
          </motion.div>
          <motion.div
            className="absolute -bottom-4 -left-4 text-5xl"
            animate={{ rotate: [0, -15, 15, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
          >
            💕
          </motion.div>
        </motion.div>

        {/* Celebration Message */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <motion.h1
                className="text-4xl md:text-6xl font-bold text-white mb-4"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🎉 HAPPY BIRTHDAY! 🎉
              </motion.h1>
              
              <motion.p
                className="text-2xl md:text-3xl font-semibold text-pink-200"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                My Beautiful <span className="text-pink-300">Khushi</span>!
              </motion.p>
              
              <motion.div
                className="space-y-2 text-lg md:text-xl text-pink-100/90"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <p>You&apos;re {yearText} today! 🎂</p>
                <p className="text-pink-200 font-medium">
                  My <span className="text-pink-300">Buggu</span>, my <span className="text-pink-300">Baby</span>, 
                  my <span className="text-pink-300">Makhan</span>, my <span className="text-pink-300">Malayi</span>...
                </p>
                <p className="mt-4 text-xl md:text-2xl font-semibold text-pink-200">
                  I love you to the moon and back! 💕
                </p>
              </motion.div>

              {/* Floating hearts */}
              <div className="absolute inset-0 pointer-events-none">
                {mounted &&
                  hearts.map((h, i) => (
                    <motion.div
                      key={i}
                      className="absolute"
                      style={{ fontSize: h.size }}
                      initial={{ x: h.x0, y: dimensions.height + 50, opacity: 0 }}
                      animate={{ y: -60, opacity: [0, 1, 1, 0] }}
                      transition={{ duration: h.duration, repeat: Infinity, delay: h.delay }}
                    >
                      💕
                    </motion.div>
                  ))}
              </div>

              {/* Actions */}
              <motion.div
                className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.4 }}
              >
                <motion.button
                  onClick={onClose}
                  className="glass rounded-full px-6 py-3 text-sm md:text-base font-medium text-pink-200 hover:bg-white/20 transition-colors touch-manipulation"
                  whileTap={{ scale: 0.98 }}
                >
                  Back to Story
                </motion.button>
                {onRestart && (
                  <motion.button
                    onClick={onRestart}
                    className="glass-strong rounded-full px-6 py-3 text-sm md:text-base font-semibold text-white bg-gradient-to-r from-pink-500/80 to-pink-600/80 hover:from-pink-500 hover:to-pink-600 transition-colors touch-manipulation"
                    whileTap={{ scale: 0.98 }}
                  >
                    Restart 💕
                  </motion.button>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

