'use client'

import { useState, useEffect, useCallback } from 'react'
import { storyData } from '@/lib/data/storyData'
import { useLocalStorage } from '@/lib/hooks/useLocalStorage'
import LandingPage from '@/components/LandingPage'
import StoryShell from '@/components/StoryShell'
import Progress from '@/components/Progress'
import NavButtons from '@/components/NavButtons'
import ConfettiController from '@/components/ConfettiController'
import CelebrationPage from '@/components/CelebrationPage'

export default function Home() {
  const [currentStep, setCurrentStep] = useLocalStorage<number>('birthday-story-step', 0)
  const [confettiTrigger, setConfettiTrigger] = useState(false)
  const [confettiIntensity, setConfettiIntensity] = useState<'small' | 'large'>('small')
  const [hasStarted, setHasStarted] = useState(currentStep > 0)
  const [showCelebration, setShowCelebration] = useState(false)

  const totalSteps = storyData.length
  const currentPage = storyData[currentStep]

  const handleNext = useCallback(() => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
      setHasStarted(true)
    }
  }, [currentStep, totalSteps, setCurrentStep])

  const handlePrev = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }, [currentStep, setCurrentStep])

  // Small confetti on first load
  useEffect(() => {
    if (currentStep === 0) {
      setConfettiIntensity('small')
      setConfettiTrigger(true)
      setTimeout(() => setConfettiTrigger(false), 100)
    }
  }, [currentStep])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (hasStarted) {
        if (e.key === 'ArrowRight' && currentStep < totalSteps - 1) {
          handleNext()
        } else if (e.key === 'ArrowLeft' && currentStep > 0) {
          handlePrev()
        }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [currentStep, totalSteps, hasStarted, handleNext, handlePrev])

  // Swipe gesture support for mobile
  useEffect(() => {
    if (!hasStarted) return

    let touchStartX = 0
    let touchEndX = 0
    const minSwipeDistance = 50

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX
    }

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndX = e.changedTouches[0].screenX
      const swipeDistance = touchStartX - touchEndX

      if (Math.abs(swipeDistance) > minSwipeDistance) {
        if (swipeDistance > 0 && currentStep < totalSteps - 1) {
          // Swipe left - next
          handleNext()
        } else if (swipeDistance < 0 && currentStep > 0) {
          // Swipe right - previous
          handlePrev()
        }
      }
    }

    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [currentStep, totalSteps, hasStarted, handleNext, handlePrev])

  const handleRestart = useCallback(() => {
    setCurrentStep(0)
    setHasStarted(false)
    setShowCelebration(false)
    setConfettiIntensity('small')
    setConfettiTrigger(true)
    setTimeout(() => setConfettiTrigger(false), 100)
  }, [setCurrentStep])

  const handleCtaClick = useCallback(() => {
    setConfettiIntensity('large')
    setConfettiTrigger(true)
    setTimeout(() => {
      setConfettiTrigger(false)
      setShowCelebration(true)
    }, 500)
  }, [])

  const handleCloseCelebration = useCallback(() => {
    setShowCelebration(false)
  }, [])

  const handleStart = useCallback(() => {
    setCurrentStep(1)
    setHasStarted(true)
  }, [setCurrentStep])

  return (
    <main className="relative w-full h-screen overflow-hidden">
      {/* Confetti Controller */}
      <ConfettiController trigger={confettiTrigger} intensity={confettiIntensity} />

      {/* Celebration Page */}
      {showCelebration && (
        <CelebrationPage
          onClose={handleCloseCelebration}
          onRestart={handleRestart}
        />
      )}

      {!showCelebration && (
        <>
          {!hasStarted ? (
            <LandingPage onStart={handleStart} />
          ) : (
            <>
              {/* Progress Indicator */}
              <Progress currentStep={currentStep} totalSteps={totalSteps} />

              {/* Story Pages */}
              <StoryShell page={currentPage} isActive={true} />

              {/* Navigation Buttons */}
              <NavButtons
                currentStep={currentStep}
                totalSteps={totalSteps}
                onNext={handleNext}
                onPrev={handlePrev}
                onRestart={handleRestart}
                cta={currentPage.cta}
                onCtaClick={handleCtaClick}
              />
            </>
          )}
        </>
      )}
    </main>
  )
}

