"use client"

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
  const maxValue = Math.max(...pickupsData.map((d) => d.without))

  return (
    <div className="space-y-8 text-center animate-in fade-in duration-700">
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 text-foreground/80 text-sm font-medium">
          <Smartphone className="w-4 h-4" />
          <span>Daily Pickups</span>
        </div>

        <Card className="p-8 bg-card/30 backdrop-blur border-border/50">
          <div className="flex items-end justify-around gap-3 h-64 mb-6">
            {daysOfWeek.map((day, index) => {
              const data = pickupsData[index]
              const withBlokHeight = (data.with / maxValue) * 100
              const withoutBlokHeight = ((data.without - data.with) / maxValue) * 100

              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-3">
                  <div className="flex-1 flex items-end w-full max-w-[50px]">
                    {/* Stacked bar */}
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${withBlokHeight + withoutBlokHeight}%` }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      className="w-full flex flex-col-reverse rounded-t-lg overflow-hidden"
                    >
                      {/* Bottom: With Blok (blue) */}
                      <div
                        className="bg-blue-500 w-full"
                        style={{ height: `${(withBlokHeight / (withBlokHeight + withoutBlokHeight)) * 100}%` }}
                      />
                      {/* Top: Without Blok (gray) */}
                      <div
                        className="bg-muted w-full"
                        style={{ height: `${(withoutBlokHeight / (withBlokHeight + withoutBlokHeight)) * 100}%` }}
                      />
                    </motion.div>
                  </div>
                  <span className="text-sm font-medium text-foreground/80">{day}</span>
                </div>
              )
            })}
          </div>

          <div className="flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-muted" />
              <span className="text-foreground/70">Without Blok</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-blue-500" />
              <span className="text-foreground/70">With Blokd</span>
            </div>
          </div>
        </Card>

        <p className="text-base text-foreground/70 leading-relaxed max-w-lg mx-auto">
          Pickups are one of the strongest indicators of a phone addiction. The average Blok user reduces them by{" "}
          <span className="font-semibold text-foreground">86%</span>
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
