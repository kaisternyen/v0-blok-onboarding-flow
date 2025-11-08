"use client"

import { useState } from "react"
import { WelcomeScreen } from "@/components/onboarding/welcome-screen"
import { SurveyFlow } from "@/components/onboarding/survey-flow"
import { PurchaseScreen } from "@/components/onboarding/purchase-screen"
import { OrderConfirmation } from "@/components/onboarding/order-confirmation"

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
