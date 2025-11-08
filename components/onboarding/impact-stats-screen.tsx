"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

interface ImpactStatsScreenProps {
  screenTime: string
  onContinue: () => void
}

// Parse screen time and return upper bound
function parseScreenTime(screenTime: string): number {
  const match = screenTime.match(/(\d+)-(\d+)/)
  if (match) {
    return Number.parseInt(match[2]) // Upper bound
  }
  return 4 // Fallback
}

export function ImpactStatsScreen({ screenTime, onContinue }: ImpactStatsScreenProps) {
  const [showFirstMessage, setShowFirstMessage] = useState(false)
  const [showSecondMessage, setShowSecondMessage] = useState(false)
  const [animatedYears, setAnimatedYears] = useState(0)

  const dailyHours = parseScreenTime(screenTime)

  // Calculate statistics
  const daysPerYear = Math.round((dailyHours * 365) / 24)
  const lifeYears = Math.round((dailyHours / 24) * 75)

  useEffect(() => {
    // Show first message immediately
    setShowFirstMessage(true)

    // Show second message after 0.6s
    const timer1 = setTimeout(() => {
      setShowSecondMessage(true)

      // Animate the years counter
      let current = 0
      const increment = lifeYears / 40 // 2 seconds / 50ms intervals = 40 steps
      const timer2 = setInterval(() => {
        current += increment
        if (current >= lifeYears) {
          setAnimatedYears(lifeYears)
          clearInterval(timer2)
        } else {
          setAnimatedYears(Math.floor(current))
        }
      }, 50)

      return () => clearInterval(timer2)
    }, 600)

    return () => {
      clearTimeout(timer1)
    }
  }, [lifeYears])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6 space-y-8">
      {showFirstMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-2"
        >
          <p className="text-xl text-foreground leading-relaxed">
            With that pace, you'll spend <span className="font-bold text-2xl text-red-400">{daysPerYear} days</span> on
            your phone this year.
          </p>
        </motion.div>
      )}

      {showSecondMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <p className="text-lg text-muted-foreground">That's not all. You're on track to spend:</p>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="py-8"
          >
            <div className="text-8xl font-bold text-red-400 tabular-nums">{animatedYears}</div>
            <div className="text-3xl font-semibold text-red-400 mt-2">years</div>
          </motion.div>

          <p className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
            Of your life, just on your phone.
          </p>
        </motion.div>
      )}

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: showSecondMessage ? 1 : 0 }} transition={{ delay: 2.5 }}>
        <Button
          onClick={onContinue}
          className="w-full max-w-md h-14 text-lg font-semibold rounded-full bg-foreground text-background hover:bg-foreground/90"
          size="lg"
        >
          Continue
        </Button>
      </motion.div>
    </div>
  )
}
