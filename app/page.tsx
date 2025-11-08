"use client"

import { useState } from "react"
import { WelcomeScreen } from "@/components/onboarding/welcome-screen"
import { SurveyFlow } from "@/components/onboarding/survey-flow"
import { AuthScreen } from "@/components/onboarding/auth-screen"
import { PurchaseScreen } from "@/components/onboarding/purchase-screen"
import { OrderConfirmation } from "@/components/onboarding/order-confirmation"
import { ActivationScreen } from "@/components/onboarding/activation-screen"
import { PermissionsScreen } from "@/components/onboarding/permissions-screen"
import { SubscriptionScreen } from "@/components/onboarding/subscription-screen"

export type FlowType = "none" | "survey" | "has-blok-auth" | "has-blok-no-auth"

export default function OnboardingPage() {
  const [currentFlow, setCurrentFlow] = useState<FlowType>("none")
  const [currentStep, setCurrentStep] = useState<string>("welcome")
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleContinue = () => {
    // Flow 1: No Blok - Survey flow
    setCurrentFlow("survey")
    setCurrentStep("survey")
  }

  const handleAlreadyHaveBlok = () => {
    // Check if authenticated (simulated - in real app, check auth state)
    if (isAuthenticated) {
      // Flow 2: Has Blok + Authenticated
      setCurrentFlow("has-blok-auth")
      setCurrentStep("activation")
    } else {
      // Flow 3: Has Blok + Not Authenticated
      setCurrentFlow("has-blok-no-auth")
      setCurrentStep("auth")
    }
  }

  const handleAuthComplete = () => {
    setIsAuthenticated(true)
    setCurrentStep("activation")
  }

  const handleActivationComplete = () => {
    setCurrentStep("permissions")
  }

  const handlePermissionsComplete = () => {
    if (currentFlow === "has-blok-no-auth") {
      setCurrentStep("subscription")
    } else {
      // Complete onboarding for Flow 2
      setCurrentStep("complete")
    }
  }

  const handleSurveyComplete = () => {
    setCurrentStep("purchase")
  }

  const handlePurchaseComplete = () => {
    setCurrentStep("order-confirmation")
  }

  const handleSubscriptionComplete = () => {
    setCurrentStep("complete")
  }

  const handleBackToWelcome = () => {
    setCurrentFlow("none")
    setCurrentStep("welcome")
  }

  return (
    <div className="min-h-screen blok-gradient">
      {currentStep === "welcome" && (
        <WelcomeScreen onContinue={handleContinue} onAlreadyHaveBlok={handleAlreadyHaveBlok} />
      )}

      {currentStep === "survey" && <SurveyFlow onComplete={handleSurveyComplete} onBack={handleBackToWelcome} />}

      {currentStep === "auth" && <AuthScreen onComplete={handleAuthComplete} onBack={handleBackToWelcome} />}

      {currentStep === "activation" && <ActivationScreen onComplete={handleActivationComplete} />}

      {currentStep === "permissions" && <PermissionsScreen onComplete={handlePermissionsComplete} />}

      {currentStep === "purchase" && (
        <PurchaseScreen onComplete={handlePurchaseComplete} onBack={handleBackToWelcome} />
      )}

      {currentStep === "subscription" && <SubscriptionScreen onComplete={handleSubscriptionComplete} />}

      {currentStep === "order-confirmation" && <OrderConfirmation onComplete={handleBackToWelcome} />}

      {currentStep === "complete" && (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 mx-auto rounded-full bg-primary flex items-center justify-center">
              <svg className="w-10 h-10 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-foreground">All Set!</h1>
            <p className="text-muted-foreground">Your Blok is ready to use</p>
          </div>
        </div>
      )}
    </div>
  )
}
