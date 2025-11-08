"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"

interface CustomPlanGeneratingScreenProps {
  onComplete: () => void
}

export function CustomPlanGeneratingScreen({ onComplete }: CustomPlanGeneratingScreenProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulate 10 second loading with progress
    const duration = 10000 // 10 seconds
    const interval = 50 // Update every 50ms
    const steps = duration / interval
    const increment = 100 / steps

    let currentProgress = 0
    const timer = setInterval(() => {
      currentProgress += increment
      if (currentProgress >= 100) {
        setProgress(100)
        clearInterval(timer)
        setTimeout(() => {
          onComplete()
        }, 500)
      } else {
        setProgress(currentProgress)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            className="w-24 h-24 mx-auto"
          >
            <Loader2 className="w-24 h-24 text-blue-400" />
          </motion.div>
        </div>

        <h2 className="text-3xl font-bold text-foreground">Generating Your Custom Plan</h2>

        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Analyzing your responses and creating a personalized strategy...
        </p>

        {/* Progress bar */}
        <div className="w-full max-w-md mx-auto">
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-blue-400"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <p className="text-sm text-muted-foreground mt-2">{Math.round(progress)}%</p>
        </div>
      </motion.div>
    </div>
  )
}
