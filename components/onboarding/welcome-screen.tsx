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
        <div className="space-y-4 -mt-4">
          <div className="w-32 h-32 mx-auto flex items-center justify-center">
            <Image src="/logo-blok.svg" alt="Blok" width={160} height={160} priority />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance leading-tight">
          Generate your custom blocking plan 
          </h1>
        </div>
        
        {/* Video */}
        <video
          src="/blok.mov"
          autoPlay
          loop
          muted
          playsInline
          className="w-full max-w-[200px] sm:max-w-[220px] md:max-w-[250px] mx-auto h-auto rounded-lg shadow-lg"
        />
      </div>

      {/* Bottom Actions */}
      <div className="sticky bottom-0 z-10 w-full max-w-md mx-auto pt-4 pb-6 bg-background/95 backdrop-blur-sm">
        <Button onClick={onContinue} className="w-full h-14 text-lg font-semibold rounded-full" size="lg">
          Start my quiz
        </Button>
      </div>
    </div>
  )
}
