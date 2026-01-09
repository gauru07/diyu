'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { StoryPage } from '@/lib/types/story'

interface StoryShellProps {
  page: StoryPage
  isActive: boolean
}

export default function StoryShell({ page, isActive }: StoryShellProps) {
  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          key={page.id}
          className="fixed inset-0 w-full h-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* Background Image */}
          <div className="absolute inset-0 w-full h-full">
            <Image
              src={page.backgroundImage}
              alt={page.title}
              fill
              className="object-cover"
              priority={page.id === 0}
              quality={90}
            />
            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-deep-purple-950/80 via-deep-purple-950/70 to-deep-purple-950/90" />
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-center justify-center px-4 py-20 safe-area">
            <motion.div
              className="glass-strong rounded-3xl p-6 md:p-12 max-w-4xl w-full max-h-[85vh] overflow-y-auto touch-pan-y"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <motion.h1
                className="text-2xl md:text-5xl font-bold text-center mb-6 md:mb-8 text-glow px-2"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                {page.title} {page.emoji && <span>{page.emoji}</span>}
              </motion.h1>
              <motion.div
                className="allow-select"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
              >
                {page.content}
              </motion.div>
            </motion.div>
          </div>

          {/* Floating decorative elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              className="absolute top-20 left-10 w-20 h-20 bg-pink-500/20 rounded-full blur-2xl"
              animate={{ y: [0, -30, 0], x: [0, 10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-20 right-10 w-32 h-32 bg-gold-500/20 rounded-full blur-3xl"
              animate={{ y: [0, 30, 0], x: [0, -10, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
            <motion.div
              className="absolute top-1/2 right-20 w-16 h-16 bg-pink-400/15 rounded-full blur-xl"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

