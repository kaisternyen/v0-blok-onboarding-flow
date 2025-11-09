"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft } from "lucide-react"
import { SurveyQuestion } from "./survey-question"
import { InfoScreen } from "./info-screen"
import { ImpactStatsScreen } from "./impact-stats-screen"
import { SavingsPitchScreen } from "./savings-pitch-screen"
import { PlanReadyScreen } from "./plan-ready-screen"
import { CustomPlanGeneratingScreen } from "./custom-plan-generating-screen"
import { CustomPlanResultsScreen } from "./custom-plan-results-screen"
import { DailyPickupsChartScreen } from "./daily-pickups-chart-screen"
import { RealisticTargetScreen } from "./realistic-target-screen"
import { ScreenTimeComparisonScreen } from "./screen-time-comparison-screen"
import { PrivacyScreen } from "./privacy-screen"
import { trackScreenView } from "@/lib/mixpanel"

interface SurveyFlowProps {
  onComplete: () => void
  onBack: () => void
}

const surveySteps = [
  {
    type: "question",
    id: "q0_age_range",
    title: "How old are you?",
    subtitle: "Select your age range.",
    options: ["Under 18", "18 to 24", "25 to 34", "35 to 44", "45 to 54", "55 to 64", "Over 64"],
  },
  {
    type: "question",
    id: "q3_screen_time",
    title: "What is your daily iPhone screen time?",
    subtitle: "Your best guess is OK.",
    options: ["1-2 hours", "3-4 hours", "5-6 hours", "7-8 hours"],
  },
  {
    type: "impact_stats",
    id: "bad_news",
  },
  {
    type: "savings_pitch",
    id: "good_news",
  },
  {
    type: "question",
    id: "q6_management_method",
    title: "How do you usually try to manage your usage?",
    subtitle: "Did you try something before?",
    options: ["iPhone's Screen Time Feature", "Screen Time Apps", "Uninstalling distracting apps", "None"],
  },
  {
    type: "info",
    id: "software_limits",
    title: "Software Has Limits",
    content: "Apps and settings are easy to bypass. Blok uses a physical solution that actually works.",
    image: "/screen-limits-comparison.png",
  },
  {
    type: "question",
    id: "q4_unlock_frequency",
    title: "How often do you unlock your phone without a clear reason?",
    subtitle: "Your best guess is OK.",
    options: ["Rarely", "A few times a day", "Every hour", "Lots of times per hour"],
  },
  {
    type: "daily_pickups_chart",
    id: "daily_pickups_chart",
  },
  {
    type: "question",
    id: "q1_time_of_day",
    title: "When do you struggle most with phone distractions?",
    subtitle: "Pick the time that's hardest for you.",
    options: ["Morning", "Afternoon", "Evening", "Night"],
  },
  {
    type: "question",
    id: "q5_context_resist",
    title: "In what context do you find it hardest to resist?",
    subtitle: "Where do you lose focus?",
    options: ["In bed", "School / Work", "During Breaks", "Commuting"],
  },
  {
    type: "question",
    id: "q8_primary_goal",
    title: "What is your goal?",
    subtitle: "Pick the outcome you're aiming for.",
    options: ["Reduce screen time", "Be more present", "Improve focus", "Get better sleep", "All of the above"],
  },
  {
    type: "question",
    id: "q9_ideal_screen_time",
    title: "What is your ideal daily screen time?",
    subtitle: "Your best guess is OK.",
    options: ["Less than 1 hour", "1-2 hours", "3-4 hours", "5-6 hours", "7-8 hours"],
  },
  {
    type: "realistic_target",
    id: "realistic_target",
  },
  {
    type: "screen_time_comparison",
    id: "screen_time_comparison",
  },
  {
    type: "question",
    id: "q2_activity",
    title: "Which activity consumes most of your time?",
    subtitle: "Let's get those apps Blokd.",
    options: ["Social Media", "Games", "News", "Shopping", "Adult Sites"],
  },
  {
    type: "privacy",
    id: "privacy",
  },
  {
    type: "plan_ready",
    id: "plan_ready",
  },
  {
    type: "plan_generating",
    id: "plan_generating",
  },
  {
    type: "plan_results",
    id: "plan_results",
  },
]

export function SurveyFlow({ onComplete, onBack }: SurveyFlowProps) {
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
        <div className={`w-full ${currentStepData.type === "info" ? "max-w-6xl" : "max-w-2xl"}`}>
          {currentStepData.type === "question" && (
            <SurveyQuestion
              title={currentStepData.title || ""}
              subtitle={currentStepData.subtitle}
              options={getFilteredOptions(currentStepData.id, currentStepData.options || [])}
              selectedAnswer={answers[currentStepData.id]}
              onAnswer={handleAnswer}
            />
          )}
          {currentStepData.type === "info" && (
            <InfoScreen
              title={currentStepData.title || ""}
              content={currentStepData.content || ""}
              image={currentStepData.image || ""}
              onContinue={handleNext}
            />
          )}
          {currentStepData.type === "impact_stats" && (
            <ImpactStatsScreen screenTime={answers.q3_screen_time || "3-4 hours"} onContinue={handleNext} />
          )}
          {currentStepData.type === "savings_pitch" && (
            <SavingsPitchScreen screenTime={answers.q3_screen_time || "3-4 hours"} onContinue={handleNext} />
          )}
          {currentStepData.type === "daily_pickups_chart" && <DailyPickupsChartScreen onContinue={handleNext} />}
          {currentStepData.type === "realistic_target" && (
            <RealisticTargetScreen
              currentScreenTime={answers.q3_screen_time || "3-4 hours"}
              idealScreenTime={answers.q9_ideal_screen_time || "1-2 hours"}
              onContinue={handleNext}
            />
          )}
          {currentStepData.type === "screen_time_comparison" && <ScreenTimeComparisonScreen onContinue={handleNext} />}
          {currentStepData.type === "privacy" && <PrivacyScreen onContinue={handleNext} />}
          {currentStepData.type === "plan_ready" && <PlanReadyScreen onContinue={handleNext} />}
          {currentStepData.type === "plan_generating" && <CustomPlanGeneratingScreen onComplete={handleNext} />}
          {currentStepData.type === "plan_results" && (
            <CustomPlanResultsScreen answers={answers} onContinue={onComplete} />
          )}
        </div>
      </div>
    </div>
  )
}
