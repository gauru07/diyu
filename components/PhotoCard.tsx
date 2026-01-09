'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface PhotoCardProps {
  src: string
  alt: string
  className?: string
  delay?: number
}

export default function PhotoCard({ src, alt, className = '', delay = 0 }: PhotoCardProps) {
  return (
    <motion.div
      className={`relative rounded-2xl overflow-hidden shadow-2xl ${className}`}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay,
        type: 'spring',
        stiffness: 100
      }}
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="relative w-full h-full aspect-[4/3]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
        <div className="absolute inset-0 bg-pink-500/20 blur-xl" />
      </div>
    </motion.div>
  )
}

