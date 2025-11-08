"use client"

import { Button } from "@/components/ui/button"

interface WelcomeScreenProps {
  onContinue: () => void
}

export function WelcomeScreen({ onContinue }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 relative overflow-hidden">
      {/* Video Background (placeholder) */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30"
          poster="/abstract-flowing-dark-patterns.jpg"
        >
          <source src="/videoblok.mov" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-2xl mx-auto text-center space-y-8">
        {/* Logo */}
        <div className="space-y-4">
          <div className="w-24 h-24 mx-auto rounded-3xl bg-primary flex items-center justify-center">
            <span className="text-5xl font-bold text-primary-foreground">B</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground text-balance leading-tight">
            The physical solution for digital distractions
          </h1>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="relative z-10 w-full max-w-md mx-auto">
        <Button onClick={onContinue} className="w-full h-14 text-lg font-semibold rounded-full" size="lg">
          Start my quiz
        </Button>
      </div>
    </div>
  )
}
