"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

interface PlanReadyScreenProps {
  onContinue: () => void
}

export function PlanReadyScreen({ onContinue }: PlanReadyScreenProps) {
  return (
    <div className="space-y-12 text-center animate-in fade-in duration-700">
      <div className="space-y-6">
        <div className="w-16 h-16 mx-auto rounded-full bg-white flex items-center justify-center">
          <Check className="w-8 h-8 text-black stroke-[3]" />
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
          Time to generate your custom plan!
        </h1>
      </div>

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
