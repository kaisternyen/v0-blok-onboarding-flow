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
  const dailyHours = parseScreenTime(screenTime)
  const distractionPct = parseDistractionPercent(distractionPercent)
  const distractionHours = (dailyHours * distractionPct) / 100
  const monthlyHours = distractionHours * 30
  const yearlyHours = distractionHours * 365

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 sm:px-6 space-y-8"
    >
      <div className="space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          What you could do with this time
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          With <span className="font-bold text-blue-400">{Math.round(monthlyHours)} hours</span> saved per month, 
          you could:
        </p>
      </div>

      <div className="w-full max-w-3xl space-y-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {skills.map((skill) => {
            const Icon = skill.icon
            return (
              <div
                key={skill.text}
                className="flex flex-col items-center justify-center p-6 bg-card/50 rounded-xl border border-border hover:border-primary/60 transition-all"
              >
                <Icon className="w-8 h-8 mb-3 text-primary" />
                <p className="text-sm font-medium text-foreground text-center">{skill.text}</p>
              </div>
            )
          })}
        </div>

        <div className="p-6 bg-card/50 rounded-xl border border-border">
          <p className="text-lg text-muted-foreground">
            That's <span className="font-bold text-foreground">{Math.round(yearlyHours)} hours</span> per year 
            you could invest in yourself.
          </p>
        </div>
      </div>

      <Button
        onClick={onContinue}
        className="w-full max-w-md h-14 text-lg font-semibold rounded-full bg-foreground text-background hover:bg-foreground/90"
        size="lg"
      >
        Continue
      </Button>
    </motion.div>
  )
}

