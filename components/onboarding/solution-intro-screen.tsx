"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface SolutionIntroScreenProps {
  onContinue: () => void
}

export function SolutionIntroScreen({ onContinue }: SolutionIntroScreenProps) {
  const [showContent, setShowContent] = useState(false)
  const [showCardAnimation, setShowCardAnimation] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setShowContent(true)
    }, 300)

    const timer2 = setTimeout(() => {
      setShowCardAnimation(true)
    }, 1000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 sm:px-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 20 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          Thankfully, we can help you solve these problems.
        </h2>
      </motion.div>

      {showContent && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-2xl space-y-8"
        >
          <div className="space-y-4">
            <h3 className="text-xl md:text-2xl font-bold text-foreground">
              Blokd is different.
            </h3>
            <p className="text-lg text-muted-foreground">
              Blok is a physical card that works like a key to block your apps.
            </p>
          </div>

          {/* Card Animation */}
          <div className="relative h-64 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -50 }}
              animate={showCardAnimation ? { 
                opacity: 1, 
                scale: 1, 
                x: 0,
                rotate: [0, -5, 5, -5, 0]
              } : { opacity: 0, scale: 0.8, x: -50 }}
              transition={{ 
                duration: 0.8, 
                delay: 0.5,
                rotate: { duration: 0.6, delay: 1.2 }
              }}
              className="relative w-48 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-2xl flex items-center justify-center"
            >
              <div className="text-white text-2xl font-bold">BLOK</div>
            </motion.div>

            {/* Phone representation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 50 }}
              animate={showCardAnimation ? { 
                opacity: 1, 
                scale: 1, 
                x: 0 
              } : { opacity: 0, scale: 0.8, x: 50 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="absolute right-0 w-32 h-56 bg-gray-900 rounded-2xl border-4 border-gray-700 shadow-xl"
            >
              <div className="h-full flex items-center justify-center">
                <div className="text-white text-xs">📱</div>
              </div>
            </motion.div>

            {/* Scanning effect */}
            {showCardAnimation && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 2]
                }}
                transition={{ 
                  duration: 1,
                  delay: 1.5,
                  repeat: 0
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-64 h-64 border-4 border-blue-400 rounded-full opacity-30"></div>
              </motion.div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 2 }}
            className="space-y-4"
          >
            <p className="text-lg text-muted-foreground">
              Scan the card to unlock your apps. Put it away to block them again.
            </p>
            <p className="text-base text-muted-foreground">
              This makes your phone be a tool again, only giving you access when you tap the card.
            </p>
          </motion.div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 10 }}
        transition={{ duration: 0.6, delay: 2.5 }}
      >
        <Button
          onClick={onContinue}
          className="w-full max-w-md h-14 text-lg font-semibold rounded-full bg-foreground text-background hover:bg-foreground/90"
          size="lg"
        >
          Continue
        </Button>
      </motion.div>
    </div>
  )
}

