"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Timer } from "lucide-react"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface ScreenTimeComparisonScreenProps {
  onContinue: () => void
}

export function ScreenTimeComparisonScreen({ onContinue }: ScreenTimeComparisonScreenProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="space-y-8 text-center animate-in fade-in duration-700">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-foreground leading-tight md:text-2xl">
          Cut your screen time by more than half.
        </h1>

        <Card className="p-8 bg-card/30 backdrop-blur border-border/50">
          <div className="flex items-center gap-2 mb-6 justify-center text-foreground/80 text-sm font-medium">
            <Timer className="w-4 h-4" />
            <span>Screen Time</span>
          </div>

          <div className="flex items-end justify-center gap-8 md:gap-16 h-64 pt-4">
            {/* Average American */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-end w-full" style={{ height: "240px" }}>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: isVisible ? "160px" : 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="w-20 md:w-24 bg-gradient-to-b from-orange-500 to-orange-600 rounded-[10px]"
                />
              </div>
              <div className="space-y-2">
                <div className="text-sm text-foreground/70 font-medium">Avg American</div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  className="px-4 py-2 bg-orange-500/20 rounded-full text-orange-200 font-bold text-lg"
                >
                  7h4min
                </motion.div>
              </div>
            </div>

            {/* Average Blok User */}
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-end w-full" style={{ height: "240px" }}>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: isVisible ? "40px" : 0 }}
                  transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                  className="w-20 md:w-24 bg-gradient-to-b from-blue-500 to-blue-600 rounded-[10px]"
                />
              </div>
              <div className="space-y-2">
                <div className="text-sm text-foreground/70 font-medium">Avg Blok User</div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="px-4 py-2 bg-blue-500/20 rounded-full text-blue-200 font-bold text-lg"
                >
                  1h 44m
                </motion.div>
              </div>
            </div>
          </div>

          <p className="text-sm text-foreground/60 mt-6">
            The average Blok user spends 75% less time on distractions than the average American.
          </p>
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
