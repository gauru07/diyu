'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface MemoryPhotoProps {
  src: string
  alt: string
  caption?: string
  delay?: number
}

export default function MemoryPhoto({ src, alt, caption, delay = 0 }: MemoryPhotoProps) {
  return (
    <motion.div
      className="relative w-full max-w-md rounded-2xl overflow-hidden shadow-2xl"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="relative aspect-[4/3]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pink-500/30 via-transparent to-transparent" />
      </div>
      {caption && (
        <div className="absolute bottom-4 left-4 right-4 text-center">
          <p className="text-white text-sm md:text-base font-medium drop-shadow-lg">
            {caption}
          </p>
        </div>
      )}
    </motion.div>
  )
}

