"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Target, Heart, Briefcase, Users, TrendingUp } from "lucide-react"

interface PainPointsScreenProps {
  goals: string
  puttingOff: string
  onContinue: () => void
}

// Generate pain points based on goals and what they're putting off
function generatePainPoints(goals: string, puttingOff: string): string[] {
  const painPoints: string[] = []
  
  const goalsLower = goals.toLowerCase()
  const puttingOffLower = puttingOff.toLowerCase()

  // Career-related
  if (goalsLower.includes("career") || goalsLower.includes("work") || goalsLower.includes("job") || 
      puttingOffLower.includes("work") || puttingOffLower.includes("career")) {
    painPoints.push("Missing career opportunities due to distraction")
  }

  // Relationship-related
  if (goalsLower.includes("relationship") || goalsLower.includes("family") || goalsLower.includes("friends") ||
      puttingOffLower.includes("relationship") || puttingOffLower.includes("family")) {
    painPoints.push("Strained relationships from being constantly on your phone")
  }

  // Health-related
  if (goalsLower.includes("health") || goalsLower.includes("fitness") || goalsLower.includes("exercise") ||
      puttingOffLower.includes("health") || puttingOffLower.includes("fitness")) {
    painPoints.push("Neglecting your physical and mental health")
  }

  // Learning/skills
  if (goalsLower.includes("learn") || goalsLower.includes("skill") || goalsLower.includes("education") ||
      puttingOffLower.includes("learn") || puttingOffLower.includes("skill")) {
    painPoints.push("Not developing new skills or pursuing learning")
  }

  // Sleep
  if (goalsLower.includes("sleep") || puttingOffLower.includes("sleep")) {
    painPoints.push("Poor sleep quality affecting your daily performance")
  }

  // Default pain points if none match
  if (painPoints.length === 0) {
    painPoints.push("Losing focus when it matters most")
    painPoints.push("Feeling unproductive and unmotivated")
    painPoints.push("Missing out on real-life experiences")
  }

  // Always add these common ones
  if (!painPoints.some(p => p.includes("time"))) {
    painPoints.push("Wasting precious time you'll never get back")
  }

  return painPoints.slice(0, 4) // Limit to 4 pain points
}

const icons = [Target, Heart, Briefcase, Users, TrendingUp]

export function PainPointsScreen({ goals, puttingOff, onContinue }: PainPointsScreenProps) {
  const [showContent, setShowContent] = useState(false)
  const painPoints = generatePainPoints(goals, puttingOff)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 sm:px-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          The real cost of distraction
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Your phone habits are impacting more than you realize:
        </p>
      </motion.div>

      {showContent && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-2xl space-y-4"
        >
          {painPoints.map((point, index) => {
            const Icon = icons[index % icons.length]
            return (
              <motion.div
                key={point}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
                className="flex items-center gap-4 p-6 bg-card/50 rounded-xl border border-border text-left"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-red-400" />
                </div>
                <p className="text-lg font-medium text-foreground flex-1">{point}</p>
              </motion.div>
            )
          })}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 10 }}
        transition={{ duration: 0.6, delay: 1.5 }}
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

