"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { DollarSign, TrendingUp } from "lucide-react"

interface MoneyWastedScreenProps {
  screenTime: string
  distractionPercent: string
  hourValue: string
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

// Parse hour value
function parseHourValue(hourValue: string): number {
  if (hourValue.includes("$5")) return 5
  if (hourValue.includes("$10")) return 10
  if (hourValue.includes("$25")) return 25
  if (hourValue.includes("$50")) return 50
  if (hourValue.includes("$100")) return 100
  if (hourValue.includes("More than $100")) return 150
  const match = hourValue.match(/(\d+)/)
  if (match) {
    return Number.parseInt(match[0])
  }
  // Default to $5 if not specified
  return 5
}

export function MoneyWastedScreen({ screenTime, distractionPercent, hourValue, onContinue }: MoneyWastedScreenProps) {
  const [showContent, setShowContent] = useState(false)
  const [animatedMonthly, setAnimatedMonthly] = useState(0)
  const [animatedYearly, setAnimatedYearly] = useState(0)

  const dailyHours = parseScreenTime(screenTime)
  const distractionPct = parseDistractionPercent(distractionPercent)
  const distractionHours = (dailyHours * distractionPct) / 100
  const hourlyValue = parseHourValue(hourValue)

  const monthlyHours = distractionHours * 30
  const yearlyHours = distractionHours * 365
  const monthlyValue = monthlyHours * hourlyValue
  const yearlyValue = yearlyHours * hourlyValue

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)

      // Animate the numbers
      let currentMonthly = 0
      let currentYearly = 0
      const incrementMonthly = monthlyValue / 40
      const incrementYearly = yearlyValue / 40

      const interval = setInterval(() => {
        currentMonthly += incrementMonthly
        currentYearly += incrementYearly

        if (currentMonthly >= monthlyValue) {
          setAnimatedMonthly(monthlyValue)
          setAnimatedYearly(yearlyValue)
          clearInterval(interval)
        } else {
          setAnimatedMonthly(Math.floor(currentMonthly))
          setAnimatedYearly(Math.floor(currentYearly))
        }
      }, 50)
    }, 300)

    return () => clearTimeout(timer)
  }, [monthlyValue, yearlyValue])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 sm:px-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          The financial impact
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          If you value your time at <span className="font-bold text-foreground">${hourlyValue}/hour</span>, 
          here's what distraction time costs you:
        </p>
      </motion.div>

      {showContent && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-2xl space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="p-8 bg-card/50 rounded-xl border border-border"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <DollarSign className="w-8 h-8 text-green-400" />
              <h3 className="text-xl font-semibold text-foreground">Per Month</h3>
            </div>
            <div className="text-5xl md:text-6xl font-bold text-green-400 tabular-nums">
              ${animatedMonthly.toLocaleString()}
            </div>
            <p className="text-muted-foreground mt-2">
              {Math.round(monthlyHours)} hours × ${hourlyValue}/hour
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="p-8 bg-card/50 rounded-xl border border-border"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <TrendingUp className="w-8 h-8 text-blue-400" />
              <h3 className="text-xl font-semibold text-foreground">Per Year</h3>
            </div>
            <div className="text-5xl md:text-6xl font-bold text-blue-400 tabular-nums">
              ${animatedYearly.toLocaleString()}
            </div>
            <p className="text-muted-foreground mt-2">
              {Math.round(yearlyHours)} hours × ${hourlyValue}/hour
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-lg text-muted-foreground"
          >
            That's potential income or value you're losing to distractions.
          </motion.p>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 10 }}
        transition={{ duration: 0.6, delay: 1.2 }}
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

