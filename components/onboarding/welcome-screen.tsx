"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

interface WelcomeScreenProps {
  onContinue: () => void
}

export function WelcomeScreen({ onContinue }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 relative overflow-hidden">
      {/* Terms and Privacy Links - Bottom Left */}
      <div className="absolute bottom-6 left-6 z-20 text-xs text-muted-foreground whitespace-nowrap">
        © 2025, Just Commit Inc.
        <span className="mx-2">•</span>
        <a href="https://blok.so/pages/terms-and-conditions" target="_blank" rel="noopener noreferrer" className="hover:underline">
          Terms
        </a>
        <span className="mx-2">•</span>
        <a href="https://blok.so/pages/privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:underline">
          Privacy
        </a>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-2xl mx-auto text-center space-y-8">
        {/* Logo */}
        <div className="space-y-4 -mt-4">
          <div className="w-32 h-32 mx-auto flex items-center justify-center">
            <Image src="/logo-blok.svg" alt="Blok" width={160} height={160} priority />
          </div>
          
          {/* Reviews */}
          <p className="text-sm text-muted-foreground font-semibold tracking-wide">
            ★★★★★ 1250+ VERIFIED REVIEWS
          </p>
          
          {/* Main Text */}
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance leading-tight">
            The physical solution to digital distractions
          </h1>
          
          {/* Subtext */}
          <p className="text-lg text-muted-foreground">
            Blok is the worlds first physical app blocker
          </p>
        </div>
        
        {/* Video and Image */}
        <div className="flex items-end justify-center -space-x-20 ml-16">
          <video
            src="/blok.mov"
            autoPlay
            loop
            muted
            playsInline
            className="w-full max-w-[200px] sm:max-w-[220px] md:max-w-[250px] h-auto rounded-lg shadow-lg"
          />
          <Image 
            src="/fv envnwrv 2.png" 
            alt="Blok product" 
            width={350} 
            height={350} 
            className="w-full max-w-[280px] sm:max-w-[300px] md:max-w-[350px] h-auto rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="w-full max-w-md mx-auto pb-16 space-y-6">
        <Button onClick={onContinue} className="w-full h-14 text-lg font-semibold rounded-2xl" size="lg">
          Get Started →
        </Button>
        
        {/* Logos Section */}
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground text-center uppercase tracking-wide">
            Supporting top performers at
          </p>
          <div className="flex items-center justify-center gap-6 opacity-60 grayscale">
            <div className="w-12 h-12 flex items-center justify-center">
              <Image src="/p_g.avif" alt="P&G logo" width={48} height={48} className="object-contain w-full h-full" />
            </div>
            <div className="w-12 h-12 flex items-center justify-center">
              <Image src="/stack.avif" alt="Stack logo" width={48} height={48} className="object-contain w-full h-full" />
            </div>
            <div className="w-24 h-12 flex items-center justify-center">
              <Image src="/microsoft.avif" alt="Microsoft logo" width={96} height={48} className="object-contain w-full h-full" />
            </div>
            <div className="w-12 h-12 flex items-center justify-center">
              <Image src="/nfl.avif" alt="NFL logo" width={48} height={48} className="object-contain w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
