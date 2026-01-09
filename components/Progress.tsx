'use client'

import { motion } from 'framer-motion'

interface ProgressProps {
  currentStep: number
  totalSteps: number
}

export default function Progress({ currentStep, totalSteps }: ProgressProps) {
  const progress = ((currentStep + 1) / totalSteps) * 100

  return (
    <div className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4 safe-area">
      <div className="glass rounded-full px-3 md:px-4 py-2.5 md:py-2 flex items-center justify-between gap-2 md:gap-4">
        <span className="text-xs md:text-sm font-medium text-pink-200 whitespace-nowrap">
          PAGE {currentStep + 1} of {totalSteps}
        </span>
        <div className="flex-1 h-1.5 bg-deep-purple-800/50 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-500 to-gold-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  )
}

