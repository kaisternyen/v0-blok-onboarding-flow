"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

interface LifespanGridScreenProps {
  age: string
  screenTime: string
  distractionPercent: string
  onContinue: () => void
}

// Parse age to get numeric value (use midpoint of range)
function parseAge(age: string): number {
  if (age.includes("Under 18")) return 16
  if (age.includes("18 to 24")) return 21
  if (age.includes("25 to 34")) return 30
  if (age.includes("35 to 44")) return 40
  if (age.includes("45 to 54")) return 50
  if (age.includes("55 to 64")) return 60
  if (age.includes("Over 64")) return 70
  return 30 // Default
}

// Parse screen time to get hours
function parseScreenTime(screenTime: string): number {
  if (screenTime.toLowerCase().includes("less than") || screenTime.toLowerCase().includes("under")) {
    return 1
  }
  if (screenTime.toLowerCase().includes("more than 8")) {
    return 10
  }
  const match = screenTime.match(/(\d+)-(\d+)/)
  if (match) {
    return Number.parseInt(match[2])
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
  return 50 // Default
}

// US average lifespan is approximately 79 years
const AVERAGE_LIFESPAN = 79

export function LifespanGridScreen({ age, screenTime, distractionPercent, onContinue }: LifespanGridScreenProps) {
  const [showGrid, setShowGrid] = useState(false)
  const [highlightedYears, setHighlightedYears] = useState<number[]>([])

  const userAge = parseAge(age)
  const dailyHours = parseScreenTime(screenTime)
  const distractionPct = parseDistractionPercent(distractionPercent)
  const distractionHours = (dailyHours * distractionPct) / 100

  // Calculate years wasted on distractions
  const yearsWasted = Math.round((distractionHours / 24) * (AVERAGE_LIFESPAN - userAge))
  const remainingYears = AVERAGE_LIFESPAN - userAge

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGrid(true)
      // Highlight years that will be wasted
      const yearsToHighlight: number[] = []
      for (let i = 0; i < Math.min(yearsWasted, remainingYears); i++) {
        yearsToHighlight.push(userAge + i)
      }
      setHighlightedYears(yearsToHighlight)
    }, 500)

    return () => clearTimeout(timer)
  }, [yearsWasted, userAge, remainingYears])

  // Create grid of years
  const totalYears = AVERAGE_LIFESPAN
  const yearsPerRow = 10
  const rows = Math.ceil(totalYears / yearsPerRow)

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 sm:px-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          This is your life in years
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Each square represents one year. Based on your current habits, you'll spend approximately{" "}
          <span className="font-bold text-red-400">{yearsWasted} years</span> on distractions.
        </p>
      </motion.div>

      {showGrid && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-4xl"
        >
          <div className="grid grid-cols-10 gap-1.5 sm:gap-2 p-4 bg-card/50 rounded-xl border border-border">
            {Array.from({ length: totalYears }, (_, i) => {
              const year = i + 1
              const isWasted = year > userAge && year <= userAge + yearsWasted
              const isPast = year <= userAge
              const isFuture = year > userAge + yearsWasted

              return (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    backgroundColor: isWasted 
                      ? "rgb(239 68 68)" 
                      : isPast 
                      ? "rgb(107 114 128)" 
                      : "rgb(59 130 246)"
                  }}
                  transition={{ 
                    duration: 0.3, 
                    delay: (i % yearsPerRow) * 0.02 + Math.floor(i / yearsPerRow) * 0.05 
                  }}
                  className={`
                    aspect-square rounded-md text-[8px] sm:text-xs font-medium
                    flex items-center justify-center
                    ${isWasted ? "bg-red-500 text-white" : isPast ? "bg-gray-500 text-white" : "bg-blue-500 text-white"}
                    ${year === userAge ? "ring-2 ring-yellow-400 ring-offset-1" : ""}
                  `}
                  title={`Year ${year}${year === userAge ? " (Current Age)" : ""}${isWasted ? " (Wasted)" : ""}`}
                >
                  {year === userAge ? "You" : ""}
                </motion.div>
              )
            })}
          </div>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-md bg-gray-500"></div>
              <span className="text-muted-foreground">Past</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-md bg-red-500"></div>
              <span className="text-muted-foreground">Wasted on distractions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-md bg-blue-500"></div>
              <span className="text-muted-foreground">Remaining</span>
            </div>
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: showGrid ? 1 : 0, y: showGrid ? 0 : 10 }}
        transition={{ duration: 0.6, delay: 1 }}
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

