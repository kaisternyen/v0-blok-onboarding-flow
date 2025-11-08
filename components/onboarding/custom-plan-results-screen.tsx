"use client"

import type React from "react"

import { motion } from "framer-motion"
import { CheckCircle2, Clock, Brain, Moon, Zap, Smartphone, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CustomPlanResultsScreenProps {
  answers: Record<string, string>
  onContinue: () => void
}

interface ExpectedResult {
  icon: React.ReactNode
  title: string
  description: string
}

interface Routine {
  emoji: string
  title: string
  timeRange: string
  apps: string[]
}

interface ResearchLink {
  title: string
  url: string
}

function generatePlan(answers: Record<string, string>) {
  const results: ExpectedResult[] = []
  const routines: Routine[] = []

  // Always include screen time reduction
  results.push({
    icon: <Smartphone className="w-6 h-6" />,
    title: "60% less screen time",
    description: "Reduce screen time by 60% to healthier levels each day",
  })

  // Based on primary goal
  const primaryGoal = answers.q8_primary_goal?.toLowerCase() || ""
  if (primaryGoal.includes("sleep")) {
    results.push({
      icon: <Moon className="w-6 h-6" />,
      title: "50% better sleep quality",
      description: "Improve your sleep quality by reducing phone use before bed",
    })
  } else if (primaryGoal.includes("focus")) {
    results.push({
      icon: <Brain className="w-6 h-6" />,
      title: "60% improved focus",
      description: "Enhance concentration and productivity during work hours",
    })
  } else if (primaryGoal.includes("present")) {
    results.push({
      icon: <Zap className="w-6 h-6" />,
      title: "40% more present moments",
      description: "Be more engaged with people and activities around you",
    })
  }

  // Add productivity boost if less than 3 results
  if (results.length < 3) {
    results.push({
      icon: <Zap className="w-6 h-6" />,
      title: "60% productivity boost",
      description: "Get more done with fewer distractions throughout your day",
    })
  }

  // Generate routines based on answers
  const timeOfDay = answers.q1_time_of_day?.toLowerCase() || ""
  const contextResist = answers.q5_context_resist?.toLowerCase() || ""
  const activity = answers.q2_activity || "Social Media"

  // Map activity to apps
  const appMap: Record<string, string[]> = {
    "Social Media": ["Instagram", "TikTok", "Facebook"],
    Games: ["Games", "Casino", "Puzzle"],
    News: ["News", "Reddit", "Twitter"],
    Shopping: ["Amazon", "Shopping", "eBay"],
    "Adult Sites": ["Adult Sites", "Dating", "Media"],
  }
  const apps = appMap[activity] || ["Instagram", "TikTok", "Facebook"]

  // Work routine
  if (primaryGoal.includes("focus") || contextResist.includes("work") || contextResist.includes("school")) {
    routines.push({
      emoji: "📊",
      title: "Work",
      timeRange: "9:00AM - 5:00PM",
      apps: apps.slice(0, 3),
    })
  }

  // Morning Focus
  if (timeOfDay.includes("morning")) {
    routines.push({
      emoji: "☀️",
      title: "Morning Focus",
      timeRange: "5:00AM - 8:30AM",
      apps: apps.slice(0, 3),
    })
  }

  // Evening Wind-down
  if (timeOfDay.includes("evening") || timeOfDay.includes("afternoon")) {
    routines.push({
      emoji: "🌙",
      title: "Evening Wind-down",
      timeRange: "6:00PM - 9:00PM",
      apps: apps.slice(0, 3),
    })
  }

  // Bedtime
  if (primaryGoal.includes("sleep") || contextResist.includes("bed") || contextResist.includes("night")) {
    routines.push({
      emoji: "😴",
      title: "Bedtime",
      timeRange: "9:00PM - 11:00PM",
      apps: apps.slice(0, 3),
    })
  }

  // Add default routines if less than 3
  if (routines.length < 3) {
    const defaults = [
      { emoji: "🎯", title: "Deep Work", timeRange: "10:00AM - 12:00PM", apps },
      { emoji: "🚗", title: "Commute", timeRange: "7:00AM - 9:00AM", apps },
      { emoji: "🏖️", title: "Weekend", timeRange: "12:00PM - 6:00PM", apps },
    ]
    for (const def of defaults) {
      if (routines.length >= 3) break
      routines.push({ ...def, apps: def.apps.slice(0, 3) })
    }
  }

  const researchLinks: ResearchLink[] = [
    {
      title: "Situational Strategies for Self Control",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4736542/",
    },
    {
      title: "The presence of smartphones reduction on cognitive capacity",
      url: "https://www.journals.uchicago.edu/doi/full/10.1086/691462",
    },
    {
      title: "Stimulus control and environmental restructuring for behavior change",
      url: "https://nsuworks.nova.edu/cps_facarticles/1104/",
    },
  ]

  return { results: results.slice(0, 3), routines: routines.slice(0, 3), researchLinks }
}

export function CustomPlanResultsScreen({ answers, onContinue }: CustomPlanResultsScreenProps) {
  const plan = generatePlan(answers)

  return (
    <div className="min-h-[70vh] px-6 py-8 space-y-8 max-w-3xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-4"
      >
        <div className="w-16 h-16 mx-auto bg-green-500/20 rounded-full flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10 text-green-400" />
        </div>
        <h2 className="text-3xl font-bold text-foreground">Congratulations, your custom plan is ready!</h2>
      </motion.div>

      {/* Expected Results */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="space-y-4"
      >
        <h3 className="text-xl font-semibold text-foreground">Expected Results:</h3>
        <div className="grid gap-4">
          {plan.results.map((result, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              className="bg-card border border-border rounded-xl p-4 flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center shrink-0 text-blue-400">
                {result.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground text-lg">{result.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{result.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Personalized Routines */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="space-y-4"
      >
        <h3 className="text-xl font-semibold text-foreground">Your personalized routines:</h3>
        <div className="grid gap-4">
          {plan.routines.map((routine, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
              className="bg-card border border-border rounded-xl p-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{routine.emoji}</span>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{routine.title}</h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Clock className="w-4 h-4" />
                    <span>{routine.timeRange}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
                  Blocking
                </span>
                <div className="flex gap-1">
                  {routine.apps.map((app, i) => (
                    <div
                      key={i}
                      className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-[10px] font-medium"
                    >
                      {app[0]}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Research Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="space-y-4"
      >
        <h3 className="text-xl font-semibold text-foreground">Research that supports our methods:</h3>
        <div className="space-y-3">
          {plan.researchLinks.map((link, index) => (
            <motion.a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
              className="block bg-card border border-border rounded-xl p-4 hover:bg-accent transition-colors"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-foreground">{link.title}</span>
                <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0" />
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Continue Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="pt-6"
      >
        <Button onClick={onContinue} size="lg" className="w-full rounded-full text-lg py-6">
          Continue to Blok Membership
        </Button>
      </motion.div>
    </div>
  )
}
