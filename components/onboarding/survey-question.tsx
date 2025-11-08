"use client"

import { Button } from "@/components/ui/button"

interface SurveyQuestionProps {
  title: string
  subtitle?: string
  options: string[]
  selectedAnswer?: string
  onAnswer: (answer: string) => void
}

export function SurveyQuestion({ title, subtitle, options, selectedAnswer, onAnswer }: SurveyQuestionProps) {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">{title}</h2>
        {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
      </div>

      <div className="grid gap-3 max-w-md mx-auto">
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
    </div>
  )
}
