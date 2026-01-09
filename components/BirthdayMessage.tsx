'use client'

import { motion } from 'framer-motion'

export default function BirthdayMessage() {
  const nicknames = ['Khushi', 'Buggu', 'Baby', 'Makhan', 'Malayi']
  
  return (
    <motion.div
      className="glass-strong rounded-2xl p-6 md:p-8 text-center space-y-4"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-5xl mb-4">🎂</div>
      <h3 className="text-2xl md:text-3xl font-bold text-pink-200 mb-4">
        Happy 22nd Birthday!
      </h3>
      <p className="text-base md:text-lg text-pink-100/90 mb-4">
        January 9, 2004 - A day that brought so much light into this world.
      </p>
      <div className="flex flex-wrap justify-center gap-2 mt-4">
        {nicknames.map((name, index) => (
          <motion.span
            key={name}
            className="px-4 py-2 bg-pink-500/20 rounded-full text-pink-200 font-medium text-sm md:text-base"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
          >
            {name}
          </motion.span>
        ))}
      </div>
      <p className="text-sm md:text-base text-pink-300/80 mt-4">
        All the names I call you, all the ways I love you. 💕
      </p>
    </motion.div>
  )
}

