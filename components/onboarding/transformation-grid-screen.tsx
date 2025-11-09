"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

interface TransformationGridScreenProps {
  screenTime: string
  distractionPercent: string
  onContinue: () => void
}

// Parse screen time to get hours
function parseScreenTime(screenTime: string): number {
  const match = screenTime.match(/(\d+)-(\d+)/)
  if (match) {
    return Number.parseInt(match[2])
  }
  if (screenTime.toLowerCase().includes("less than") || screenTime.toLowerCase().includes("under")) {
    return 1
  }
  return 4
}

// Parse distraction percent
function parseDistractionPercent(percent: string): number {
  if (percent.includes("Less than 25%")) return 20
  if (percent.includes("25-50%")) return 37
  if (percent.includes("50-75%")) return 62
  if (percent.includes("75-90%")) return 82
  if (percent.includes("More than 90%")) return 95
  const match = percent.match(/(\d+)/)
  if (match) {
    return Number.parseInt(match[0])
  }
  return 50
}

export function TransformationGridScreen({ screenTime, distractionPercent, onContinue }: TransformationGridScreenProps) {
  const [showContent, setShowContent] = useState(false)
  const [animatedYears, setAnimatedYears] = useState(0)

  const dailyHours = parseScreenTime(screenTime)
  const distractionPct = parseDistractionPercent(distractionPercent)
  const distractionHours = (dailyHours * distractionPct) / 100
  
  // Assume 60% reduction with Blok
  const hoursSaved = distractionHours * 0.6
  const yearsSaved = Math.max(1, Math.round((hoursSaved / 24) * 75))

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)

      // Animate the years counter
      let current = 0
      const increment = yearsSaved / 40
      const interval = setInterval(() => {
        current += increment
        if (current >= yearsSaved) {
          setAnimatedYears(yearsSaved)
          clearInterval(interval)
        } else {
          setAnimatedYears(Math.floor(current))
        }
      }, 50)
    }, 300)

    return () => clearTimeout(timer)
  }, [yearsSaved])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 sm:px-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          Transformation Grid
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          With Blok, you can save up to:
        </p>
      </motion.div>

      {showContent && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-2xl"
        >
          <div className="p-8 bg-card/50 rounded-xl border border-border">
            <div className="text-7xl md:text-8xl font-bold text-blue-400 tabular-nums mb-4">
              {animatedYears}
            </div>
            <div className="text-3xl font-semibold text-blue-400 mb-6">years</div>
            <p className="text-lg text-muted-foreground">
              of your life back by reducing distractions
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-8 p-6 bg-card/50 rounded-xl border border-border"
          >
            <p className="text-lg text-muted-foreground">
              You can use this time to: learn a new instrument, master a skill, build better relationships, 
              improve your health, and achieve your goals.
            </p>
          </motion.div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 10 }}
        transition={{ duration: 0.6, delay: 1.5 }}
      >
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

