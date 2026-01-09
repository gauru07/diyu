'use client'

import { useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'

interface ConfettiControllerProps {
  trigger: boolean
  intensity?: 'small' | 'large'
}

export default function ConfettiController({ trigger, intensity = 'small' }: ConfettiControllerProps) {
  const hasTriggered = useRef(false)

  useEffect(() => {
    if (!trigger || hasTriggered.current) return

    hasTriggered.current = true

    if (intensity === 'large') {
      // Huge confetti burst
      const duration = 3000
      const animationEnd = Date.now() + duration
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 }

      function randomInRange(min: number, max: number) {
        return Math.random() * (max - min) + min
      }

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now()

        if (timeLeft <= 0) {
          return clearInterval(interval)
        }

        const particleCount = 50 * (timeLeft / duration)

        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        })
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        })
      }, 250)

      // Final burst
      setTimeout(() => {
        confetti({
          particleCount: 200,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#ec4899', '#f59e0b', '#a855f7', '#ffffff'],
        })
      }, duration)
    } else {
      // Small confetti on first load
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#ec4899', '#f59e0b', '#a855f7'],
      })
    }
  }, [trigger, intensity])

  return null
}

