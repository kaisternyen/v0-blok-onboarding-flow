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
          <div className="w-24 h-24 mx-auto flex items-center justify-center">
            <Image src="/logo-blok.svg" alt="Blok" width={120} height={120} priority />
          </div>
          <h1 className="text-4xl font-bold text-foreground text-balance leading-tight md:text-4xl">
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
          className="w-full max-w-[250px] mx-auto h-auto rounded-lg shadow-lg"
        />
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
