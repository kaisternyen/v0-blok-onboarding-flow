"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

interface WelcomeScreenProps {
  onContinue: () => void
}

export function WelcomeScreen({ onContinue }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 relative overflow-hidden">
      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-2xl mx-auto text-center space-y-8">
        {/* Logo */}
        <div className="space-y-6 -mt-4">
          <div className="w-32 h-32 mx-auto flex items-center justify-center">
            <Image src="/logo-blok.svg" alt="Blok" width={160} height={160} priority />
          </div>
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance leading-tight">
              Let's walk through a few basic questions.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Learn how much time you spend on distractions and the impact it has on your career, relationships and goals (you may be surprised).
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="sticky bottom-0 z-10 w-full max-w-md mx-auto pt-4 pb-6 bg-background/95 backdrop-blur-sm">
        <Button onClick={onContinue} className="w-full h-14 text-lg font-semibold rounded-full" size="lg">
          Get Started
        </Button>
      </div>
    </div>
  )
}
