"use client"

import { useState, useEffect } from "react"
import { WelcomeScreen } from "@/components/onboarding/welcome-screen"
import { IntroScreen } from "@/components/onboarding/intro-screen"
import { SurveyFlow } from "@/components/onboarding/survey-flow"
import { PurchaseScreen } from "@/components/onboarding/purchase-screen"
import { OrderConfirmation } from "@/components/onboarding/order-confirmation"
import { trackScreenView, trackABTestVariant, trackSessionStart } from "@/lib/mixpanel"

const getABTestVariant = () => {
  if (typeof window === "undefined") return "control"

  try {
    // Check if variant already assigned (prefer localStorage for cross-session consistency)
    const stored = localStorage.getItem("ab_test_variant") || sessionStorage.getItem("ab_test_variant")
    if (stored) {
      // Sync to localStorage if it was only in sessionStorage
      if (!localStorage.getItem("ab_test_variant")) {
        localStorage.setItem("ab_test_variant", stored)
      }
      return stored
    }

    // 50/50 random assignment using crypto.getRandomValues for better randomness
    const randomValue = crypto.getRandomValues(new Uint32Array(1))[0] / (0xFFFFFFFF + 1)
    const variant = randomValue < 0.5 ? "control" : "experiment"
    
    // Store in both localStorage (for persistence) and sessionStorage (for fallback)
    localStorage.setItem("ab_test_variant", variant)
    sessionStorage.setItem("ab_test_variant", variant)
    
    return variant
  } catch (error) {
    // Fallback to Math.random() if crypto API or storage fails
    console.warn("A/B test variant assignment fallback:", error)
    const variant = Math.random() < 0.5 ? "control" : "experiment"
    try {
      sessionStorage.setItem("ab_test_variant", variant)
    } catch {
      // Storage completely unavailable
    }
    return variant
  }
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
    setCurrentStep("intro")
  }

  const handleIntroComplete = () => {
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

      {currentStep === "intro" && <IntroScreen onContinue={handleIntroComplete} onBack={handleBackToWelcome} />}

      {currentStep === "survey" && (
        <SurveyFlow 
          onComplete={handleSurveyComplete} 
          onBack={handleBackToWelcome}
          variant={abTestVariant}
        />
      )}

      {currentStep === "purchase" && (
        <PurchaseScreen variant={abTestVariant} onComplete={handlePurchaseComplete} onBack={handleBackToWelcome} />
      )}

      {currentStep === "order-confirmation" && <OrderConfirmation onComplete={handleBackToWelcome} />}
    </div>
  )
}
