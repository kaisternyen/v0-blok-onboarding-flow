"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Star, Quote } from "lucide-react"

interface SocialProofScreenProps {
  onContinue: () => void
}

const testimonials = [
  {
    name: "Sarah M.",
    rating: 5,
    text: "Blok has completely transformed my relationship with my phone. I've saved 3 hours per day and finally finished writing my book!",
  },
  {
    name: "James K.",
    rating: 5,
    text: "I was skeptical at first, but the physical card makes all the difference. No more mindless scrolling. My productivity has skyrocketed.",
  },
  {
    name: "Emily R.",
    rating: 5,
    text: "Best investment I've made this year. I'm more present with my family and actually getting things done. Highly recommend!",
  },
]

export function SocialProofScreen({ onContinue }: SocialProofScreenProps) {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)
    }, 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 sm:px-6 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-4"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
          What our users say
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Join thousands who have taken back control of their time
        </p>
      </motion.div>

      {showContent && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-4xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
                className="p-6 bg-card/50 rounded-xl border border-border text-left"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-muted-foreground mb-3" />
                <p className="text-muted-foreground mb-4 leading-relaxed">{testimonial.text}</p>
                <p className="text-sm font-semibold text-foreground">— {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 10 }}
        transition={{ duration: 0.6, delay: 1.2 }}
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

