"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

interface SurveyQuestionProps {
  title: string
  subtitle?: string
  options: string[]
  selectedAnswer?: string
  onAnswer: (answer: string) => void
}

export function SurveyQuestion({ title, subtitle, options, selectedAnswer, onAnswer }: SurveyQuestionProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8 max-w-md mx-auto"
    >
      <div className="space-y-2 text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">{title}</h2>
        {subtitle && <p className="text-lg text-muted-foreground max-w-md leading-relaxed">{subtitle}</p>}
      </div>

      <div className="grid gap-3">
        {options.map((option) => (
          <Button
            key={option}
            onClick={() => onAnswer(option)}
            variant={selectedAnswer === option ? "default" : "outline"}
            className="h-14 text-base font-medium rounded-2xl border-2 hover:border-primary/60 transition-all"
            size="lg"
          >
            {option}
          </Button>
        ))}
      </div>
    </motion.div>
  )
}
