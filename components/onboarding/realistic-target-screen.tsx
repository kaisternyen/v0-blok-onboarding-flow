"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

interface RealisticTargetScreenProps {
  currentScreenTime: string
  idealScreenTime: string
  onContinue: () => void
}

export function RealisticTargetScreen({ currentScreenTime, idealScreenTime, onContinue }: RealisticTargetScreenProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  // Calculate hours difference
  const getHoursFromRange = (range: string): number => {
    const match = range.match(/(\d+)-(\d+)/)
    if (match) {
      return (Number.parseInt(match[1]) + Number.parseInt(match[2])) / 2
    }
    return 4
  }

  const currentHours = getHoursFromRange(currentScreenTime)
  const idealHours = getHoursFromRange(idealScreenTime)
  const hoursDifference = Math.abs(currentHours - idealHours)

  return (
    <div className="space-y-12 text-center animate-in fade-in duration-700">
      <div className="space-y-6">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
          Loosing <span className="text-cyan-400">{hoursDifference.toFixed(0)}h</span> of screen time is a realistic
          target. It's not hard at all!
        </h1>

        <p
          className={`text-lg text-foreground/70 max-w-2xl mx-auto transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          90% of users say that the change is obvious after using Blokd.
        </p>
      </div>

      <Button
        onClick={onContinue}
        className="w-full max-w-md h-14 text-lg font-semibold rounded-full bg-foreground text-background hover:bg-foreground/90"
        size="lg"
      >
        Continue
      </Button>
    </div>
  )
}
