"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { BookOpen, Music, Dumbbell, Code, Languages, Palette, Camera, GraduationCap } from "lucide-react"

interface TimeShowcaseScreenProps {
  screenTime: string
  distractionPercent: string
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

const skills = [
  { icon: BookOpen, text: "Read 200+ books" },
  { icon: Music, text: "Learn to play an instrument" },
  { icon: Dumbbell, text: "Get in the best shape of your life" },
  { icon: Code, text: "Master a programming language" },
  { icon: Languages, text: "Become fluent in a new language" },
  { icon: Palette, text: "Develop artistic skills" },
  { icon: Camera, text: "Learn photography" },
  { icon: GraduationCap, text: "Complete online courses" },
]

export function TimeShowcaseScreen({ screenTime, distractionPercent, onContinue }: TimeShowcaseScreenProps) {
  const [showContent, setShowContent] = useState(false)

  const dailyHours = parseScreenTime(screenTime)
  const distractionPct = parseDistractionPercent(distractionPercent)
  const distractionHours = (dailyHours * distractionPct) / 100
  const monthlyHours = distractionHours * 30
  const yearlyHours = distractionHours * 365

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
          What you could do with this time
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          With <span className="font-bold text-blue-400">{Math.round(monthlyHours)} hours</span> saved per month, 
          you could:
        </p>
      </motion.div>

      {showContent && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-3xl"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {skills.map((skill, index) => {
              const Icon = skill.icon
              return (
                <motion.div
                  key={skill.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex flex-col items-center justify-center p-6 bg-card/50 rounded-xl border border-border hover:border-primary/60 transition-all"
                >
                  <Icon className="w-8 h-8 mb-3 text-primary" />
                  <p className="text-sm font-medium text-foreground text-center">{skill.text}</p>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-8 p-6 bg-card/50 rounded-xl border border-border"
          >
            <p className="text-lg text-muted-foreground">
              That's <span className="font-bold text-foreground">{Math.round(yearlyHours)} hours</span> per year 
              you could invest in yourself.
            </p>
          </motion.div>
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

