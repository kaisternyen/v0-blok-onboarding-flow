"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ShieldCheck, Lock } from "lucide-react"
import { useEffect, useState } from "react"

interface PrivacyScreenProps {
  onContinue: () => void
}

export function PrivacyScreen({ onContinue }: PrivacyScreenProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="space-y-8 text-center animate-in fade-in duration-700">
      <div className="space-y-6">
        <div
          className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-foreground/10 transition-all duration-700 ${
            isVisible ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        >
          <ShieldCheck className="w-10 h-10 text-foreground" />
        </div>

        <h1
          className={`text-3xl md:text-4xl font-bold text-foreground leading-tight transition-all duration-700 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          Thank you for trusting us
        </h1>

        <p
          className={`text-xl text-foreground/70 max-w-md mx-auto transition-all duration-700 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          Now let's personalize Blokd for you...
        </p>
      </div>

      <Card
        className={`p-6 bg-card/30 backdrop-blur border-border/50 max-w-lg mx-auto transition-all duration-700 delay-500 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <div className="flex items-start gap-4 text-left">
          <div className="shrink-0 mt-1">
            <Lock className="w-5 h-5 text-foreground/70" />
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-foreground">Your Privacy Matters to Us</h3>
            <p className="text-sm text-foreground/60 leading-relaxed">
              All your screen time usage never leaves your iPhone and data is stored safely.
            </p>
          </div>
        </div>
      </Card>

      <Button
        onClick={onContinue}
        className="w-full max-w-md h-14 text-lg font-semibold rounded-full bg-foreground text-background hover:bg-foreground/90"
        size="lg"
      >
        Continue
      </Button>
    </div>
  )
}
