"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface GoodBadNewsScreenProps {
  onComplete: () => void
}

export function GoodBadNewsScreen({ onComplete }: GoodBadNewsScreenProps) {
  const [showText, setShowText] = useState(false)

  useEffect(() => {
    // Show the text after a brief moment
    const timer = setTimeout(() => {
      setShowText(true)
    }, 300)

    // Auto advance after 3 seconds
    const advanceTimer = setTimeout(() => {
      onComplete()
    }, 3000)

    return () => {
      clearTimeout(timer)
      clearTimeout(advanceTimer)
    }
  }, [onComplete])

  return (
    <div className="flex items-center justify-center min-h-screen px-4 sm:px-6">
      <AnimatePresence>
        {showText && (
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-center"
          >
            We have some good and bad news...
          </motion.h1>
        )}
      </AnimatePresence>
    </div>
  )
}

