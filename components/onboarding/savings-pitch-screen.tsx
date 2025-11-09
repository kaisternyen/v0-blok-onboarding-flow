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
  const [isMobile, setIsMobile] = useState(false)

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
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640)
    }
    
    checkMobile()
    window.addEventListener("resize", checkMobile)

    const timer1 = setTimeout(() => {
      setShowChart(true)
    }, 300)

    const timer2 = setTimeout(() => {
      setShowCaption(true)
    }, 1800)

    return () => {
      window.removeEventListener("resize", checkMobile)
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen sm:min-h-[70vh] text-center px-4 sm:px-6 space-y-6 sm:space-y-8 py-8 sm:py-0">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <p className="text-base sm:text-xl text-foreground leading-relaxed mb-2 px-6 sm:px-8">
          However, we can help you cut that down by
        </p>
        <div className="text-4xl sm:text-6xl font-bold text-blue-400 my-4">{yearsSaved}+ years</div>
      </motion.div>

      {showChart && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-2xl mt-4 sm:mt-8"
        >
          <div className="bg-card/50 rounded-xl px-3 sm:px-6 py-3.5 sm:py-7 border border-border">
            <div className="flex items-end justify-around h-52 sm:h-60 gap-1.5 sm:gap-3 pt-6 sm:pt-8">
              {chartData.map((item, index) => {
                const totalHeight = item.productive + item.moderate + item.distracting
                const maxTotal = 85 // approximate max for scaling
                const containerHeight = isMobile ? 208 : 240 // h-52 on mobile (208px), h-60 on desktop (240px)
                const availableHeight = containerHeight - (isMobile ? 24 : 32) // subtract pt-6 (24px) on mobile, pt-8 (32px) on desktop padding
                const barHeight = (totalHeight / maxTotal) * availableHeight
                const distractingHeight = (item.distracting / totalHeight) * barHeight
                const moderateHeight = (item.moderate / totalHeight) * barHeight
                const productiveHeight = (item.productive / totalHeight) * barHeight

                return (
                  <div key={item.day} className="flex flex-col items-center gap-1.5 sm:gap-2 flex-1">
                    <div className="flex-1 flex items-end w-full max-w-[32px] sm:max-w-[50px]">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${barHeight}px` }}
                        transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                        className="w-full overflow-hidden flex flex-col"
                      >
                        {/* Bottom: Productive (blue) */}
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${productiveHeight}px` }}
                          transition={{ duration: 0.6, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                          className="bg-blue-500 w-full flex-shrink-0 rounded-t-[5px]"
                        />
                        {/* Middle: Moderate (cyan) */}
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${moderateHeight}px` }}
                          transition={{ duration: 0.6, delay: index * 0.1 + 0.4, ease: "easeOut" }}
                          className="bg-cyan-400 w-full flex-shrink-0"
                        />
                        {/* Top: Distracting (orange) */}
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${distractingHeight}px` }}
                          transition={{ duration: 0.6, delay: index * 0.1 + 0.5, ease: "easeOut" }}
                          className="bg-orange-500 w-full flex-shrink-0 rounded-b-[5px]"
                        />
                      </motion.div>
                    </div>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="text-[10px] sm:text-xs text-muted-foreground whitespace-nowrap"
                    >
                      {item.day}
                    </motion.span>
                  </div>
                )
              })}
            </div>

            {/* Legend */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex flex-wrap justify-center gap-3 sm:gap-6 mt-4 sm:mt-6 text-[10px] sm:text-xs"
            >
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-blue-500"></div>
                <span className="text-muted-foreground">Productive</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-cyan-400"></div>
                <span className="text-muted-foreground">Moderate</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-orange-500"></div>
                <span className="text-muted-foreground">Distracting</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}

      {showCaption && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-xs sm:text-sm text-muted-foreground max-w-md leading-relaxed px-2"
        >
          <p>
            Based on Blok's historical data, we see users reduce screen time by an average of{" "}
            <span className="font-semibold text-foreground">72%</span>
          </p>
        </motion.div>
      )}

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: showCaption ? 1 : 0 }} transition={{ delay: 0.5 }}>
        <Button
          onClick={onContinue}
          className="w-full max-w-md h-12 sm:h-14 text-base sm:text-lg font-semibold rounded-full bg-foreground text-background hover:bg-foreground/90"
          size="lg"
        >
          Continue
        </Button>
      </motion.div>
    </div>
  )
}
