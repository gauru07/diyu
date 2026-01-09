'use client'

import { motion } from 'framer-motion'
import PhotoCard from './PhotoCard'

interface PhotoGalleryProps {
  photos: Array<{ src: string; alt: string }>
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4 max-w-3xl mx-auto">
      {photos.map((photo, index) => (
        <PhotoCard
          key={index}
          src={photo.src}
          alt={photo.alt}
          delay={index * 0.1}
          className={index % 3 === 0 ? 'col-span-2' : ''}
        />
      ))}
    </div>
  )
}

