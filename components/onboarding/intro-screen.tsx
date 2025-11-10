"use client"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"

interface IntroScreenProps {
  onContinue: () => void
  onBack?: () => void
}

export function IntroScreen({ onContinue, onBack }: IntroScreenProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with Progress */}
      <div className="fixed top-0 left-0 right-0 z-20 bg-background/30 backdrop-blur-md border-b border-border/50">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            {onBack && (
              <Button variant="ghost" size="icon" onClick={onBack} className="shrink-0">
                <ChevronLeft className="w-5 h-5" />
              </Button>
            )}
            <div className="flex-1">
              <Progress value={0} className="h-2" />
            </div>
            <span className="text-sm text-muted-foreground shrink-0">
              0 / 20
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between p-6 pt-20">
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md">
            <motion.div 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4 text-left"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
                Let's walk through a few basic questions.
              </h2>
              <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
                Learn how much time you spend on distractions (you may be surprised)
              </p>
              <p className="text-lg font-bold text-foreground tracking-wide pt-4">
                3 MIN
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="w-full max-w-md mx-auto space-y-6">
          <Button
            onClick={onContinue}
            className="w-full h-14 text-base font-medium rounded-2xl"
            size="lg"
          >
            Get Started
          </Button>
          
          {/* University Logos Section */}
          <div>
            <p className="text-xs text-muted-foreground text-center uppercase tracking-wide mb-0">
              Powered by research at:
            </p>
            <div className="flex items-center justify-center gap-6 -mt-14">
            <div className="w-32 h-20 flex items-center justify-center" style={{ filter: 'grayscale(1) brightness(2) contrast(0.6)' }}>
              <Image src="/stanford-university-logo.png" alt="Stanford University" width={128} height={80} className="object-contain w-full h-full" />
            </div>
            <div className="w-32 h-20 flex items-center justify-center" style={{ filter: 'grayscale(1) brightness(2) contrast(0.6)' }}>
              <Image src="/UniversityofPennsylvania_FullLogo_RGB-4_0.png" alt="University of Pennsylvania" width={128} height={80} className="object-contain w-full h-full" />
            </div>
            <div className="w-48 h-48 flex items-center justify-center" style={{ filter: 'grayscale(1) brightness(5) contrast(0.3)' }}>
              <Image src="/university-of-southern-california-logo-png.webp" alt="USC" width={192} height={192} className="object-contain w-full h-full" />
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
