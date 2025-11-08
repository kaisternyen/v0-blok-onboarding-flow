"use client"

import { useState, useEffect } from "react"
import { WelcomeScreen } from "@/components/onboarding/welcome-screen"
import { SurveyFlow } from "@/components/onboarding/survey-flow"
import { PurchaseScreen } from "@/components/onboarding/purchase-screen"
import { OrderConfirmation } from "@/components/onboarding/order-confirmation"
import { trackScreenView, trackABTestVariant, trackSessionStart } from "@/lib/mixpanel"

const getABTestVariant = () => {
  if (typeof window === "undefined") return "control"

  // Check if variant already assigned in session storage
  const stored = sessionStorage.getItem("ab_test_variant")
  if (stored) return stored

  // 50/50 random assignment
  const variant = Math.random() < 0.5 ? "control" : "experiment"
  sessionStorage.setItem("ab_test_variant", variant)
  return variant
}

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState<string>("welcome")
  const [abTestVariant] = useState(getABTestVariant())

  // Track session start on mount (only once per browser session)
  useEffect(() => {
    trackSessionStart({
      ab_test_variant: abTestVariant,
    })
  }, [abTestVariant])

  // Track A/B test variant on mount
  useEffect(() => {
    trackABTestVariant(abTestVariant)
  }, [abTestVariant])

  // Track screen views when step changes
  useEffect(() => {
    trackScreenView(currentStep, {
      ab_test_variant: abTestVariant,
    })
  }, [currentStep, abTestVariant])

  const handleContinue = () => {
    setCurrentStep("survey")
  }

  const handleSurveyComplete = () => {
    setCurrentStep("purchase")
  }

  const handlePurchaseComplete = () => {
    setCurrentStep("order-confirmation")
  }

  const handleBackToWelcome = () => {
    setCurrentStep("welcome")
  }

  return (
    <div className="min-h-screen blok-gradient">
      {currentStep === "welcome" && <WelcomeScreen onContinue={handleContinue} />}

      {currentStep === "survey" && <SurveyFlow onComplete={handleSurveyComplete} onBack={handleBackToWelcome} />}

      {currentStep === "purchase" && (
        <PurchaseScreen variant={abTestVariant} onComplete={handlePurchaseComplete} onBack={handleBackToWelcome} />
      )}

      {currentStep === "order-confirmation" && <OrderConfirmation onComplete={handleBackToWelcome} />}
    </div>
  )
}
