'use client'

import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocalStorage } from '@/lib/hooks/useLocalStorage'

interface GratitudePillsProps {
  storageKey?: string
  prompt?: string
  placeholder?: string
}

export default function GratitudePills({
  storageKey = 'birthday-gratitude-names',
  prompt = 'Type one name you’re grateful for (you can add many)',
  placeholder = 'e.g., Mom, Dad, Bestie, Mentor…',
}: GratitudePillsProps) {
  const [names, setNames] = useLocalStorage<string[]>(storageKey, [])
  const [draft, setDraft] = useState('')

  const cleaned = useMemo(() => draft.trim().replace(/\s+/g, ' '), [draft])

  const addName = () => {
    if (!cleaned) return
    if (names.some((n) => n.toLowerCase() === cleaned.toLowerCase())) return
    setNames([...names, cleaned].slice(0, 18))
    setDraft('')
  }

  const removeName = (name: string) => {
    setNames(names.filter((n) => n !== name))
  }

  return (
    <div className="glass-strong rounded-2xl p-5 md:p-6 space-y-4">
      <p className="text-sm md:text-base text-pink-200 text-center">{prompt}</p>

      <div className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              addName()
            }
          }}
          placeholder={placeholder}
          className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-pink-200/50 focus:outline-none focus:ring-2 focus:ring-pink-500"
          aria-label="Add a name"
        />
        <motion.button
          onClick={addName}
          disabled={!cleaned}
          className="rounded-xl px-4 py-3 font-semibold text-white bg-gradient-to-r from-pink-500 to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
          whileTap={{ scale: 0.98 }}
        >
          Add
        </motion.button>
      </div>

      <AnimatePresence>
        {names.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="flex flex-wrap gap-2 justify-center"
          >
            {names.map((name) => (
              <motion.button
                key={name}
                onClick={() => removeName(name)}
                className="px-3 py-1.5 rounded-full bg-pink-500/15 border border-pink-400/25 text-pink-100 text-sm hover:bg-pink-500/25 transition-colors touch-manipulation"
                whileTap={{ scale: 0.98 }}
                aria-label={`Remove ${name}`}
                title="Tap to remove"
              >
                {name}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-xs text-center text-pink-300/70">
        Tap a name to remove it. (Saved on this device.)
      </p>
    </div>
  )
}


