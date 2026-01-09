'use client'

import { motion } from 'framer-motion'

interface NavButtonsProps {
  currentStep: number
  totalSteps: number
  onNext: () => void
  onPrev: () => void
  onRestart?: () => void
  cta?: string
  onCtaClick?: () => void
}

const ChevronLeft = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
)

const ChevronRight = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
)

export default function NavButtons({
  currentStep,
  totalSteps,
  onNext,
  onPrev,
  onRestart,
  cta,
  onCtaClick,
}: NavButtonsProps) {
  const isFirst = currentStep === 0
  const isLast = currentStep === totalSteps - 1

  return (
    <div className="fixed bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4 safe-area">
      <div className="flex items-center justify-center gap-3 md:gap-4">
        {!isFirst && (
          <motion.button
            onClick={onPrev}
            className="glass rounded-full p-4 md:p-3 hover:bg-white/20 transition-colors touch-manipulation text-pink-200 min-w-[56px] min-h-[56px] flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Previous page"
          >
            <ChevronLeft />
          </motion.button>
        )}

        {isLast && cta && onCtaClick ? (
          <motion.button
            onClick={onCtaClick}
            className="glass-strong rounded-full px-6 md:px-8 py-4 text-base md:text-lg font-semibold text-pink-100 hover:bg-white/25 transition-colors touch-manipulation min-h-[56px]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {cta}
          </motion.button>
        ) : !isLast ? (
          <motion.button
            onClick={onNext}
            className="glass rounded-full p-4 md:p-3 hover:bg-white/20 transition-colors touch-manipulation text-pink-200 min-w-[56px] min-h-[56px] flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Next page"
          >
            <ChevronRight />
          </motion.button>
        ) : null}

        {isLast && onRestart && (
          <motion.button
            onClick={onRestart}
            className="glass rounded-full px-5 md:px-6 py-3 text-sm md:text-base font-medium text-pink-200 hover:bg-white/20 transition-colors touch-manipulation min-h-[56px]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Restart
          </motion.button>
        )}
      </div>
    </div>
  )
}

