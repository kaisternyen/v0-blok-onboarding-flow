"use client"

import { Button } from "@/components/ui/button"

interface OrderConfirmationProps {
  onComplete: () => void
}

export function OrderConfirmation({ onComplete }: OrderConfirmationProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8 text-center">
        <div className="space-y-6">
          <div className="w-32 h-32 mx-auto rounded-full bg-primary flex items-center justify-center">
            <svg className="w-16 h-16 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Your card is on the way!</h2>
            <p className="text-lg text-muted-foreground">You'll receive tracking information via email shortly.</p>
          </div>
        </div>

        <Button onClick={onComplete} className="w-full h-14 text-lg font-semibold rounded-full" size="lg">
          Go back to home screen
        </Button>
      </div>
    </div>
  )
}
