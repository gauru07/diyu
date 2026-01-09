'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import GratitudePills from '@/components/GratitudePills'

interface ValuedPerson {
  name: string
  role: string
  message: string
  emoji: string
  photo?: string
}

const valuedPeople: ValuedPerson[] = [
  {
    name: 'NANI',
    role: 'Your Grandmother',
    message: 'Her love and wisdom flow through you. Her strength is your strength, her heart is your heart.',
    emoji: '👵',
    photo: '/photos/Screenshot-2026-01-08-at-8.13.29-PM.jpg',
  },
  {
    name: 'SIMRAN',
    role: 'Your Best Friend',
    message: 'Your confidante, your partner in everything. The bond you share is unbreakable.',
    emoji: '👭',
    photo: '/photos/Screenshot-2026-01-08-at-8.12.25-PM.jpg',
  },
]

export default function ValuedPeople() {
  return (
    <div className="space-y-6 md:space-y-8">
      <motion.p
        className="text-lg md:text-2xl text-center text-pink-100 mb-6 md:mb-8 px-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Your Pillars (and everyone who loves you) 💕
      </motion.p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
        {valuedPeople.map((person, index) => (
          <motion.div
            key={person.name}
            className="glass-strong rounded-2xl p-5 md:p-6 text-center space-y-3 md:space-y-4 touch-manipulation relative overflow-hidden"
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ 
              duration: 0.5, 
              delay: index * 0.15,
              type: 'spring',
              stiffness: 100
            }}
            whileHover={{ scale: 1.03, y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* Decorative background glow */}
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 rounded-full blur-2xl -z-0"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                delay: index * 0.5
              }}
            />
            
            <div className="relative z-10">
              {/* Photo background */}
              {person.photo && (
                <motion.div
                  className="absolute inset-0 opacity-20 -z-0 rounded-2xl overflow-hidden"
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    className="object-cover blur-md"
                    quality={70}
                  />
                </motion.div>
              )}
              
              <div className="relative z-10">
                <motion.div
                  className="text-5xl md:text-6xl mb-3"
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3
                  }}
                >
                  {person.emoji}
                </motion.div>
                
                <h3 className="text-xl md:text-2xl font-bold text-pink-200 mb-1">
                  {person.name}
                </h3>
                
                <p className="text-sm md:text-base text-pink-300/80 mb-3">
                  {person.role}
                </p>
                
                <p className="text-sm md:text-base text-pink-100/90 leading-relaxed px-2">
                  {person.message}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto">
        <GratitudePills
          storageKey="birthday-gratitude-names"
          prompt="There are so many people who show up for you — write a few names here (family, friends, anyone)."
          placeholder="Type a name and press Add…"
        />
      </div>

      <motion.div
        className="text-center mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <p className="text-base md:text-lg text-pink-200/90 px-4">
          On your special day, remember: you are surrounded by love, 
          supported by amazing people, and cherished beyond measure. 💕
        </p>
      </motion.div>
    </div>
  )
}

