"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft } from "lucide-react"
import { SurveyQuestion } from "./survey-question"
import { InfoScreen } from "./info-screen"
import { TimeShowcaseScreen } from "./time-showcase-screen"
import { PainPointsScreen } from "./pain-points-screen"
import { LifespanGridScreen } from "./lifespan-grid-screen"
import { MoneyWastedScreen } from "./money-wasted-screen"
import { SolutionIntroScreen } from "./solution-intro-screen"
import { BenefitsScreen } from "./benefits-screen"
import { TransformationGridScreen } from "./transformation-grid-screen"
import { HowItWorksScreen } from "./how-it-works-screen"
import { SocialProofScreen } from "./social-proof-screen"
import { FeaturesScreen } from "./features-screen"
import { FinalLandingScreen } from "./final-landing-screen"
import { trackScreenView } from "@/lib/mixpanel"

interface SurveyFlowProps {
  onComplete: () => void
  onBack: () => void
  variant?: string
}

const surveySteps = [
  {
    type: "question",
    id: "q_age",
    title: "How old are you?",
    subtitle: "Select your age range.",
    options: ["Under 18", "18 to 24", "25 to 34", "35 to 44", "45 to 54", "55 to 64", "Over 64"],
  },
  {
    type: "question",
    id: "q_screen_time",
    title: "What's your daily screen time?",
    subtitle: "Your best guess is OK.",
    options: ["Less than 1 hour", "1-2 hours", "3-4 hours", "5-6 hours", "7-8 hours", "More than 8 hours"],
  },
  {
    type: "question",
    id: "q_hour_value",
    title: "How much do you value your hour?",
    subtitle: "What is one hour of your time worth to you?",
    options: ["$5", "$10", "$25", "$50", "$100", "More than $100"],
  },
  {
    type: "question",
    id: "q_distraction_percent",
    title: "What percent of that screen time is \"distraction content\"?",
    subtitle: "Social media, doomscrolling, feeds, aimless videos",
    options: ["Less than 25%", "25-50%", "50-75%", "75-90%", "More than 90%"],
  },
  {
    type: "question",
    id: "q_goals_blocked",
    title: "Do you feel like spending time on your phone is stopping you from reaching some goals?",
    subtitle: "Be honest with yourself.",
    options: ["Yes, definitely", "Sometimes", "Not really", "No"],
  },
  {
    type: "question",
    id: "q_putting_off",
    title: "What are you putting off by spending time on your phone?",
    subtitle: "Select all that apply.",
    options: ["Work/Career goals", "Health & Fitness", "Learning new skills", "Relationships", "Creative projects", "Other"],
  },
  {
    type: "question",
    id: "q_most_distracted",
    title: "What keeps you most distracted?",
    subtitle: "What's your biggest time sink?",
    options: ["Social Media", "Games", "News/Doomscrolling", "Shopping", "Videos/Streaming", "Other"],
  },
  {
    type: "question",
    id: "q_check_frequency",
    title: "How many times per hour do you check your phone?",
    subtitle: "Your best estimate.",
    options: ["Less than once", "1-2 times", "3-5 times", "6-10 times", "More than 10 times"],
  },
  {
    type: "time_showcase",
    id: "time_showcase",
  },
  {
    type: "question",
    id: "q_pickup_reason",
    title: "What is the primary reason you first pick up your phone?",
    subtitle: "What triggers you to grab it?",
    options: ["Spending some spare time", "Checking friends", "Boredom", "Habit", "Notifications", "Work/Productivity"],
  },
  {
    type: "question",
    id: "q_after_scrolling",
    title: "After scrolling, how do you feel?",
    subtitle: "Be honest about the emotional impact.",
    options: ["Refreshed and happy", "Neutral", "Slightly anxious", "Guilty or regretful", "Drained and empty"],
  },
  {
    type: "question",
    id: "q_primary_goals",
    title: "What are your primary goals?",
    subtitle: "What matters most to you right now?",
    options: ["Career advancement", "Better relationships", "Health & fitness", "Learning & growth", "Financial success", "Work-life balance"],
  },
  {
    type: "pain_points",
    id: "pain_points",
  },
  {
    type: "lifespan_grid",
    id: "lifespan_grid",
  },
  {
    type: "money_wasted",
    id: "money_wasted",
  },
  {
    type: "solution_intro",
    id: "solution_intro",
  },
  {
    type: "question",
    id: "q_tried_solutions",
    title: "Have you tried any solutions for your screen time before?",
    subtitle: "What have you attempted?",
    options: ["iPhone's Screen Time", "Screen Time Apps", "Uninstalling apps", "Willpower alone", "None", "Multiple methods"],
  },
  {
    type: "benefits",
    id: "benefits",
  },
  {
    type: "transformation_grid",
    id: "transformation_grid",
  },
  {
    type: "how_it_works",
    id: "how_it_works",
  },
  {
    type: "social_proof",
    id: "social_proof",
  },
  {
    type: "features",
    id: "features",
  },
  {
    type: "final_landing",
    id: "final_landing",
  },
]

export function SurveyFlow({ onComplete, onBack, variant = "control" }: SurveyFlowProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [isFading, setIsFading] = useState(false)

  const currentStepData = surveySteps[currentStepIndex]
  const progress = ((currentStepIndex + 1) / surveySteps.length) * 100

  // Track screen view when step changes
  useEffect(() => {
    trackScreenView(`survey_${currentStepData.id}`, {
      step_index: currentStepIndex,
      step_type: currentStepData.type,
      total_steps: surveySteps.length,
    })
  }, [currentStepIndex, currentStepData.id, currentStepData.type])

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [currentStepData.id]: answer })
    handleNext()
  }

  const handleNext = () => {
    setIsFading(true)
    setTimeout(() => {
      if (currentStepIndex < surveySteps.length - 1) {
        setCurrentStepIndex(currentStepIndex + 1)
      } else {
        // If we're at the last step, go to final landing screen
        // This is handled by the final landing screen component
        onComplete()
      }
      setIsFading(false)
    }, 200)
  }

  const handlePrevious = () => {
    setIsFading(true)
    setTimeout(() => {
      if (currentStepIndex > 0) {
        setCurrentStepIndex(currentStepIndex - 1)
      } else {
        onBack()
      }
      setIsFading(false)
    }, 200)
  }

  // Helper function to get the maximum hours from a screen time range
  const getMaxHours = (screenTime: string): number => {
    // Handle "Less than 1 hour" option
    if (screenTime.toLowerCase().includes("less than") || screenTime.toLowerCase().includes("under")) {
      return 1
    }
    const match = screenTime.match(/(\d+)-(\d+)/)
    if (match) {
      return Number.parseInt(match[2])
    }
    return 0
  }

  // Filter options for ideal screen time based on current screen time
  const getFilteredOptions = (stepId: string, baseOptions: string[]): string[] => {
    if (stepId === "q9_ideal_screen_time" && answers.q3_screen_time) {
      const currentMaxHours = getMaxHours(answers.q3_screen_time)
      return baseOptions.filter((option) => {
        const optionMaxHours = getMaxHours(option)
        return optionMaxHours < currentMaxHours
      })
    }
    return baseOptions
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with Progress */}
      <div className="fixed top-0 left-0 right-0 z-20 bg-background/30 backdrop-blur-md border-b border-border/50">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={handlePrevious} className="shrink-0">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <Progress value={progress} className="h-2" />
            </div>
            <span className="text-sm text-muted-foreground shrink-0">
              {currentStepIndex + 1} / {surveySteps.length}
            </span>
          </div>
        </div>
      </div>

      {/* Content with fade transition */}
      <div
        className="flex-1 flex items-center justify-center p-6 pt-20 transition-opacity duration-200"
        style={{ opacity: isFading ? 0 : 1 }}
      >
        <div className={`w-full ${currentStepData.type === "info" || currentStepData.type === "final_landing" ? "max-w-6xl" : "max-w-2xl"}`}>
          {currentStepData.type === "question" && (
            <SurveyQuestion
              title={currentStepData.title || ""}
              subtitle={currentStepData.subtitle}
              options={getFilteredOptions(currentStepData.id, currentStepData.options || [])}
              selectedAnswer={answers[currentStepData.id]}
              onAnswer={handleAnswer}
            />
          )}
          {currentStepData.type === "time_showcase" && (
            <TimeShowcaseScreen
              screenTime={answers.q_screen_time || "3-4 hours"}
              distractionPercent={answers.q_distraction_percent || "50-75%"}
              onContinue={handleNext}
            />
          )}
          {currentStepData.type === "pain_points" && (
            <PainPointsScreen
              goals={answers.q_primary_goals || ""}
              puttingOff={answers.q_putting_off || ""}
              onContinue={handleNext}
            />
          )}
          {currentStepData.type === "lifespan_grid" && (
            <LifespanGridScreen
              age={answers.q_age || "25 to 34"}
              screenTime={answers.q_screen_time || "3-4 hours"}
              distractionPercent={answers.q_distraction_percent || "50-75%"}
              onContinue={handleNext}
            />
          )}
          {currentStepData.type === "money_wasted" && (
            <MoneyWastedScreen
              screenTime={answers.q_screen_time || "3-4 hours"}
              distractionPercent={answers.q_distraction_percent || "50-75%"}
              hourValue={answers.q_hour_value || "$10"}
              onContinue={handleNext}
            />
          )}
          {currentStepData.type === "solution_intro" && (
            <SolutionIntroScreen onContinue={handleNext} />
          )}
          {currentStepData.type === "benefits" && (
            <BenefitsScreen onContinue={handleNext} />
          )}
          {currentStepData.type === "transformation_grid" && (
            <TransformationGridScreen
              screenTime={answers.q_screen_time || "3-4 hours"}
              distractionPercent={answers.q_distraction_percent || "50-75%"}
              onContinue={handleNext}
            />
          )}
          {currentStepData.type === "how_it_works" && (
            <HowItWorksScreen onContinue={handleNext} />
          )}
          {currentStepData.type === "social_proof" && (
            <SocialProofScreen onContinue={handleNext} />
          )}
          {currentStepData.type === "features" && (
            <FeaturesScreen onContinue={handleNext} />
          )}
          {currentStepData.type === "final_landing" && (
            <FinalLandingScreen
              screenTime={answers.q_screen_time || "3-4 hours"}
              distractionPercent={answers.q_distraction_percent || "50-75%"}
              hourValue={answers.q_hour_value || "$10"}
              variant={variant}
              onComplete={onComplete}
            />
          )}
        </div>
      </div>
    </div>
  )
}
