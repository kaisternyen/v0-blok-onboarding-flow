"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { trackShopifyButtonClick, addUTMParameters } from "@/lib/mixpanel"
import Image from "next/image"

interface FinalLandingScreenProps {
  screenTime: string
  distractionPercent: string
  hourValue: string
  variant: string
  onComplete: () => void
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
  return 5
}

export function FinalLandingScreen({ 
  screenTime, 
  distractionPercent, 
  hourValue, 
  variant,
  onComplete 
}: FinalLandingScreenProps) {
  const [showContent, setShowContent] = useState(false)
  const [animatedHours, setAnimatedHours] = useState(0)
  const [animatedSavings, setAnimatedSavings] = useState(0)

  const dailyHours = parseScreenTime(screenTime)
  const distractionPct = parseDistractionPercent(distractionPercent)
  const distractionHours = (dailyHours * distractionPct) / 100
  const hourlyValue = parseHourValue(hourValue)

  // Assume 60% reduction with Blok
  const hoursSavedPerMonth = Math.round(distractionHours * 0.6 * 30)
  const monthlySavings = hoursSavedPerMonth * hourlyValue

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)

      // Animate the numbers
      let currentHours = 0
      let currentSavings = 0
      const incrementHours = hoursSavedPerMonth / 40
      const incrementSavings = monthlySavings / 40

      const interval = setInterval(() => {
        currentHours += incrementHours
        currentSavings += incrementSavings

        if (currentHours >= hoursSavedPerMonth) {
          setAnimatedHours(hoursSavedPerMonth)
          setAnimatedSavings(monthlySavings)
          clearInterval(interval)
        } else {
          setAnimatedHours(Math.floor(currentHours))
          setAnimatedSavings(Math.floor(currentSavings))
        }
      }, 50)
    }, 300)

    return () => clearTimeout(timer)
  }, [hoursSavedPerMonth, monthlySavings])

  const handleShopifyRedirect = () => {
    trackShopifyButtonClick(variant, {
      offer_type: variant === "experiment" ? "one_time_purchase" : "subscription_bundle",
      hours_saved: hoursSavedPerMonth,
      monthly_savings: monthlySavings,
    })

    const baseUrl = variant === "experiment" 
      ? "https://blok.so/cart/44304860938380:1"
      : "https://blok.so/cart/44536102879372:1,44378768375948:1"
    
    const urlWithUTM = addUTMParameters(baseUrl, variant)
    window.open(urlWithUTM, "_blank")
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 sm:px-6 space-y-8 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 20 }}
        transition={{ duration: 0.6 }}
        className="space-y-6 w-full max-w-2xl"
      >
        <div className="w-24 h-24 mx-auto flex items-center justify-center">
          <Image src="/logo-blok.svg" alt="Blok" width={160} height={160} />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-foreground">
          Ready to take back control?
        </h1>

        {showContent && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="p-8 bg-card/50 rounded-xl border border-border space-y-4">
              <div>
                <p className="text-2xl font-bold text-blue-400 tabular-nums">
                  {animatedHours} hours
                </p>
                <p className="text-muted-foreground">saved per month</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-center gap-3">
                  <span className="text-3xl md:text-4xl text-muted-foreground line-through tabular-nums">
                    ${animatedSavings.toLocaleString()}/month
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="text-5xl md:text-6xl font-bold text-green-400 tabular-nums">
                    ${variant === "experiment" ? "59.99" : "59.99"}
                  </div>
                  <p className="text-lg text-foreground font-semibold">
                    {variant === "experiment" ? "one-time" : "per year"}
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground pt-4 border-t border-border">
                Based on {hoursSavedPerMonth} hours × ${hourlyValue}/hour = ${animatedSavings.toLocaleString()}/month value
              </p>
            </div>

            <div className="relative w-full max-w-md mx-auto aspect-[4/3]">
              <Image src="/membership-cover.png" alt="Blok Card" fill className="object-contain" />
            </div>

            <div className="space-y-4">
              <Button
                onClick={handleShopifyRedirect}
                className="w-full h-16 text-xl font-semibold rounded-full bg-foreground text-background hover:bg-foreground/90"
                size="lg"
              >
                Get Your Blok Card
              </Button>
              <p className="text-sm text-muted-foreground">
                Start saving time and money today
              </p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}

