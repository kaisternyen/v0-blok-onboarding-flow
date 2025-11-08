"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

interface SavingsPitchScreenProps {
  screenTime: string
  onContinue: () => void
}

function parseScreenTime(screenTime: string): number {
  const match = screenTime.match(/(\d+)-(\d+)/)
  if (match) {
    return Number.parseInt(match[2])
  }
  return 4
}

export function SavingsPitchScreen({ screenTime, onContinue }: SavingsPitchScreenProps) {
  const [showChart, setShowChart] = useState(false)
  const [showCaption, setShowCaption] = useState(false)

  const dailyHours = parseScreenTime(screenTime)
  const hoursSaved = dailyHours * 0.6 // 60% reduction
  const yearsSaved = Math.max(1, Math.round((hoursSaved / 24) * 75))

  const chartData = [
    { day: "3 days", productive: 20, moderate: 15, distracting: 50 },
    { day: "5 days", productive: 25, moderate: 20, distracting: 40 },
    { day: "7 days", productive: 30, moderate: 15, distracting: 30 },
    { day: "10 days", productive: 35, moderate: 15, distracting: 25 },
    { day: "20 days", productive: 40, moderate: 10, distracting: 15 },
    { day: "30 days", productive: 45, moderate: 8, distracting: 12 },
  ]

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setShowChart(true)
    }, 300)

    const timer2 = setTimeout(() => {
      setShowCaption(true)
    }, 1800)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6 space-y-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <p className="text-xl text-foreground leading-relaxed mb-2">However, we can help you cut that down by</p>
        <div className="text-6xl font-bold text-blue-400 my-4">{yearsSaved}+ years</div>
      </motion.div>

      {showChart && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-lg mt-8"
        >
          <div className="bg-card/50 rounded-xl p-6 border border-border">
            <div className="flex items-end justify-around h-64 gap-3">
              {chartData.map((item, index) => {
                const totalHeight = item.productive + item.moderate + item.distracting
                const maxTotal = 85 // approximate max for scaling

                return (
                  <div key={item.day} className="flex flex-col items-center gap-2 flex-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(totalHeight / maxTotal) * 100}%` }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      className="w-full max-w-[50px] rounded-t-lg overflow-hidden flex flex-col-reverse"
                    >
                      {/* Bottom: Distracting (orange) */}
                      <div
                        className="bg-orange-500 w-full"
                        style={{ height: `${(item.distracting / totalHeight) * 100}%` }}
                      />
                      {/* Middle: Moderate (cyan) */}
                      <div
                        className="bg-cyan-400 w-full"
                        style={{ height: `${(item.moderate / totalHeight) * 100}%` }}
                      />
                      {/* Top: Productive (blue) */}
                      <div
                        className="bg-blue-500 w-full"
                        style={{ height: `${(item.productive / totalHeight) * 100}%` }}
                      />
                    </motion.div>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="text-xs text-muted-foreground whitespace-nowrap"
                    >
                      {item.day}
                    </motion.span>
                  </div>
                )
              })}
            </div>

            {/* Legend */}
            <div className="flex justify-center gap-6 mt-6 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-muted-foreground">Productive</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-400"></div>
                <span className="text-muted-foreground">Moderate</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                <span className="text-muted-foreground">Distracting</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {showCaption && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-sm text-muted-foreground max-w-md leading-relaxed"
        >
          <p>Based on Blok's historical data,</p>
          <p>we see users reduce screen time</p>
          <p>
            by an average of <span className="font-semibold text-foreground">72%</span>
          </p>
        </motion.div>
      )}

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: showCaption ? 1 : 0 }} transition={{ delay: 0.5 }}>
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
