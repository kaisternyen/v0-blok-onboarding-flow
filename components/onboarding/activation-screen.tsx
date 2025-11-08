"use client"

import { useState } from "react"

interface ActivationScreenProps {
  onComplete: () => void
}

export function ActivationScreen({ onComplete }: ActivationScreenProps) {
  const [isActivating, setIsActivating] = useState(false)

  const handleActivate = async () => {
    setIsActivating(true)
    // Simulate NFC activation
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsActivating(false)
    onComplete()
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-12 text-center">
        <div className="space-y-8">
          {/* Animated Logo */}
          <button
            onClick={handleActivate}
            disabled={isActivating}
            className={`w-48 h-48 mx-auto rounded-full bg-primary flex items-center justify-center transition-all duration-300 ${
              isActivating ? "scale-110 animate-pulse" : "hover:scale-105"
            } ripple-effect ${isActivating ? "active" : ""}`}
          >
            <span className="text-8xl font-bold text-primary-foreground">B</span>
          </button>

          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              {isActivating ? "Activating your Blok..." : "Let's practice"}
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              {isActivating ? "Please wait..." : "Tap the logo above to scan the Blok"}
            </p>
          </div>
        </div>

        {!isActivating && (
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              <span>Tap the logo to activate</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
