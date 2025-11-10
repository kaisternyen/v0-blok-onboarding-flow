"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

interface BadNewsScreenProps {
  screenTime: string
  distractionPercent: string
  age: string
  onContinue: () => void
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
  if (percent.includes("Less than 10%")) return 5
  if (percent.includes("10-25%")) return 17
  if (percent.includes("25-50%")) return 37
  if (percent.includes("50-75%")) return 62
  if (percent.includes("More than 75%")) return 85
  const match = percent.match(/(\d+)/)
  if (match) {
    return Number.parseInt(match[0])
  }
  return 50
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
  return 30
}

const AVERAGE_LIFESPAN = 79

export function BadNewsScreen({ screenTime, distractionPercent, age, onContinue }: BadNewsScreenProps) {
  const [showTitle, setShowTitle] = useState(false)
  const [showMainText, setShowMainText] = useState(false)
  const [showYearsSection, setShowYearsSection] = useState(false)
  const [showSubline, setShowSubline] = useState(false)
  const [showButton, setShowButton] = useState(false)
  const [animatedDays, setAnimatedDays] = useState(0)
  const [animatedYears, setAnimatedYears] = useState(0)

  const dailyHours = parseScreenTime(screenTime)
  const distractionPct = parseDistractionPercent(distractionPercent)
  const distractionHours = (dailyHours * distractionPct) / 100
  const userAge = parseAge(age)
  
  // Calculate days this year
  const daysThisYear = Math.round((distractionHours / 24) * 365)
  
  // Calculate years over lifetime (from current age to 80)
  const yearsRemaining = 80 - userAge
  const yearsWasted = Math.round((daysThisYear * yearsRemaining) / 365)

  useEffect(() => {
    // Smooth staggered appearance
    const titleTimer = setTimeout(() => setShowTitle(true), 500)
    const mainTextTimer = setTimeout(() => setShowMainText(true), 1200)
    
    // Start counting days after text appears
    let daysInterval: NodeJS.Timeout
    const startDaysAnimation = setTimeout(() => {
      daysInterval = setInterval(() => {
        setAnimatedDays((prev) => {
          if (prev >= daysThisYear) {
            clearInterval(daysInterval)
            return daysThisYear
          }
          return prev + Math.ceil(daysThisYear / 40)
        })
      }, 25)
    }, 1500)

    // Show years section after days animation completes
    const yearsTimer = setTimeout(() => setShowYearsSection(true), 3500)
    
    // Start counting years
    let yearsInterval: NodeJS.Timeout
    const startYearsAnimation = setTimeout(() => {
      yearsInterval = setInterval(() => {
        setAnimatedYears((prev) => {
          if (prev >= yearsWasted) {
            clearInterval(yearsInterval)
            return yearsWasted
          }
          return prev + 1
        })
      }, 50)
    }, 3800)
    
    const sublineTimer = setTimeout(() => setShowSubline(true), 5000)
    const buttonTimer = setTimeout(() => setShowButton(true), 5500)

    return () => {
      clearTimeout(titleTimer)
      clearTimeout(mainTextTimer)
      clearTimeout(yearsTimer)
      clearTimeout(sublineTimer)
      clearTimeout(buttonTimer)
      clearTimeout(startDaysAnimation)
      clearTimeout(startYearsAnimation)
      if (daysInterval) clearInterval(daysInterval)
      if (yearsInterval) clearInterval(yearsInterval)
    }
  }, [daysThisYear, yearsWasted])

  return (
    <div className="flex flex-col min-h-screen">
      {/* Content with fade transition */}
      <div className="flex-1 flex items-center justify-center p-6 pt-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md text-center space-y-8"
        >
          {showTitle && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-lg text-muted-foreground">
                the bad news is...
              </h2>
            </motion.div>
          )}

          {/* Days section */}
          {showMainText && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-2"
            >
              <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight text-balance">
                You're on pace to spend <span className="text-red-500">{animatedDays} days</span> on your phone this year.
              </h1>
            </motion.div>
          )}

          {/* Years section */}
          {showYearsSection && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <p className="text-lg text-muted-foreground">
                That's not all. You're on track to spend:
              </p>
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-2"
              >
                <div className="text-7xl md:text-8xl font-bold text-foreground tracking-tight">
                  {animatedYears}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-foreground">
                  years
                </div>
              </motion.div>
              {showSubline && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <p className="text-lg text-muted-foreground">
                    Of your life, just on your phone.
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Bottom button - fixed position */}
      <div className="w-full max-w-md mx-auto px-6 pb-6">
        {showButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Button
              onClick={onContinue}
              className="w-full h-14 text-base font-medium rounded-2xl"
              size="lg"
            >
              See how to fix this
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

