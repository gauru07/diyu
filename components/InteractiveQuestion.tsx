'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface InteractiveQuestionProps {
  question: string
  placeholder?: string
  onAnswer?: (answer: string) => void
}

export default function InteractiveQuestion({ question, placeholder = 'Type your answer...', onAnswer }: InteractiveQuestionProps) {
  const [answer, setAnswer] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (answer.trim()) {
      setSubmitted(true)
      onAnswer?.(answer)
    }
  }

  return (
    <motion.div
      className="glass-strong rounded-2xl p-6 md:p-8 space-y-4 max-w-md mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-xl md:text-2xl font-semibold text-pink-200 text-center mb-4">
        {question}
      </h3>
      
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="input"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-pink-200/50 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none min-h-[100px]"
              rows={4}
            />
            <motion.button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-pink-500 to-pink-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-pink-600 hover:to-pink-700 transition-all touch-manipulation"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Share Your Answer 💕
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="thankyou"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-2"
          >
            <div className="text-4xl mb-2">💕</div>
            <p className="text-pink-200 text-lg">Thank you for sharing!</p>
            <p className="text-pink-300/80 text-sm">Your answer is saved in my heart forever.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

