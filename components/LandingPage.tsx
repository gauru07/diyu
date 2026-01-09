'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface LandingPageProps {
  onStart: () => void
}

export default function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center px-4 safe-area overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/photos/image.jpg"
          alt="Birthday Girl"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-purple-950/85 via-deep-purple-950/75 to-deep-purple-950/90" />
      </div>
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl"
          animate={{ y: [0, -30, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-32 right-10 w-40 h-40 bg-gold-500/20 rounded-full blur-3xl"
          animate={{ y: [0, 30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-400/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center space-y-8 max-w-md w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Photo Circle */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
        >
          <div className="relative">
            <motion.div
              className="absolute inset-0 bg-pink-500/30 rounded-full blur-2xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-pink-400/50 shadow-2xl">
              <Image
                src="/photos/image.jpg"
                alt="My Khushi"
                fill
                className="object-cover"
                quality={90}
              />
            </div>
            <motion.div
              className="absolute -top-2 -right-2 text-4xl"
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💕
            </motion.div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-white mb-2"
          style={{ fontFamily: 'cursive' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          Hey <span className="text-pink-300">Khushi</span>! 💕
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          className="space-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <p className="text-lg md:text-xl text-pink-200/90 px-4">
            My <span className="font-semibold text-pink-200">Buggu</span>, my <span className="font-semibold text-pink-200">Baby</span>
          </p>
          <p className="text-base md:text-lg text-pink-300/80 px-4">
            Do you even know how special you are? ✨
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="pt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <motion.button
            onClick={onStart}
            className="w-full max-w-xs mx-auto bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-semibold text-lg py-4 px-8 rounded-full shadow-lg shadow-pink-500/50 touch-manipulation active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Open My Heart</span>
            <span className="text-xl">💕</span>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Bottom decorative text */}
      <motion.div
        className="absolute bottom-8 text-center space-y-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      >
        <p className="text-sm text-pink-300/60">
          A Special Message From Your GAURAV 💌
        </p>
        <p className="text-xs text-pink-400/50">
          Happy 22nd Birthday, January 9, 2004 🎂
        </p>
      </motion.div>
    </div>
  )
}

