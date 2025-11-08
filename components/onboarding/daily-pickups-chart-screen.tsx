"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Smartphone } from "lucide-react"
import { motion } from "framer-motion"

interface DailyPickupsChartScreenProps {
  onContinue: () => void
}

const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const pickupsData = [
  { without: 180, with: 25 },
  { without: 165, with: 23 },
  { without: 140, with: 20 },
  { without: 155, with: 22 },
  { without: 190, with: 27 },
  { without: 210, with: 29 },
  { without: 220, with: 31 },
]

export function DailyPickupsChartScreen({ onContinue }: DailyPickupsChartScreenProps) {
  const [showChart, setShowChart] = useState(false)
  const maxValue = Math.max(...pickupsData.map((d) => d.without))

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowChart(true)
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="space-y-8 text-center animate-in fade-in duration-700">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 text-foreground/80 text-sm font-medium">
          <Smartphone className="w-4 h-4" />
          <span>Daily Pickups</span>
        </div>

        <Card className="p-8 bg-card/30 backdrop-blur border-border/50">
          {showChart && (
            <div className="flex items-end justify-around gap-3 h-48 mb-6 pt-4">
              {daysOfWeek.map((day, index) => {
                const data = pickupsData[index]
                const containerHeight = 192 // h-48 = 192px
                const availableHeight = containerHeight - 16 // subtract pt-4 (16px) padding
                const barHeight = (data.without / maxValue) * availableHeight
                const withBlokHeight = (data.with / data.without) * barHeight
                const withoutBlokHeight = ((data.without - data.with) / data.without) * barHeight

                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-3">
                    <div className="flex-1 flex items-end w-full max-w-[50px]">
                      {/* Stacked bar */}
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${barHeight}px` }}
                        transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                        className="w-full flex flex-col-reverse overflow-hidden rounded-[5px]"
                      >
                        {/* Bottom: With Blok (blue) */}
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${withBlokHeight}px` }}
                          transition={{ duration: 0.6, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                          className="bg-blue-500 w-full flex-shrink-0 rounded-b-[5px]"
                        />
                        {/* Top: Without Blok (gray) */}
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${withoutBlokHeight}px` }}
                          transition={{ duration: 0.6, delay: index * 0.1 + 0.4, ease: "easeOut" }}
                          className="bg-muted w-full flex-shrink-0 rounded-t-[5px]"
                        />
                      </motion.div>
                    </div>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="text-sm font-medium text-foreground/80"
                    >
                      {day}
                    </motion.span>
                  </div>
                )
              })}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: showChart ? 1 : 0 }}
            transition={{ delay: 1.2 }}
            className="flex items-center justify-center gap-6 text-sm"
          >
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-muted" />
              <span className="text-foreground/70">Without Blok</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-blue-500" />
              <span className="text-foreground/70">With Blokd</span>
            </div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: showChart ? 1 : 0 }}
            transition={{ delay: 1.4 }}
            className="text-sm text-foreground/80 mt-6 text-center"
          >
            Pickups are one of the strongest indicators of a phone addiction. The average Blok user reduces them by 86%
          </motion.p>
        </Card>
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
