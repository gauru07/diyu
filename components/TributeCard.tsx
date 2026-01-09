'use client'

import { motion } from 'framer-motion'

interface TributeCardProps {
  name: string
  description: string
  emoji: string
}

export default function TributeCard({ name, description, emoji }: TributeCardProps) {
  return (
    <motion.div
      className="glass-strong rounded-2xl p-5 md:p-6 text-center space-y-3 md:space-y-4 touch-manipulation"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="text-4xl md:text-5xl mb-2">{emoji}</div>
      <h3 className="text-xl md:text-2xl font-bold text-pink-200">{name}</h3>
      <p className="text-sm md:text-base text-pink-100/90 leading-relaxed px-2">{description}</p>
    </motion.div>
  )
}

