"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"

interface SubscriptionScreenProps {
  onComplete: () => void
}

export function SubscriptionScreen({ onComplete }: SubscriptionScreenProps) {
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSubscribe = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    onComplete()
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-2xl mx-auto p-6 space-y-8">
        <div className="text-center space-y-4 pt-8">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-primary flex items-center justify-center">
            <span className="text-3xl font-bold text-primary-foreground">B</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">Start Your Free Year</h1>
          <p className="text-lg text-muted-foreground">Complete your setup with a free membership.</p>
        </div>

        <div className="relative w-full max-w-md mx-auto aspect-square">
          <Image src="/premium-black-card-product-shot.jpg" alt="Blok Card" fill className="object-contain" />
        </div>

        <Card className="p-6 space-y-4 bg-card/50 backdrop-blur">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-foreground">Blok Card</span>
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground line-through">$59.99</span>
                <span className="text-lg font-bold text-foreground">PAID</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-foreground">Lifetime Warranty</span>
              <span className="text-lg font-bold text-foreground">FREE</span>
            </div>
            <div className="flex justify-between items-start pt-3 border-t border-border">
              <div>
                <div className="font-medium text-foreground">Blok Membership</div>
                <div className="text-sm text-muted-foreground">Schedules, Analytics & More</div>
              </div>
              <span className="text-xl font-bold text-foreground">$59.99 / year</span>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-foreground">Due Today</span>
              <span className="text-2xl font-bold text-foreground">$0</span>
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <Button
            onClick={handleSubscribe}
            disabled={isProcessing}
            className="w-full h-14 text-lg font-semibold rounded-full bg-foreground text-background hover:bg-foreground/90"
            size="lg"
          >
            {isProcessing ? "Processing..." : "􀣵 Pay with Apple Pay"}
          </Button>
          <Button
            onClick={handleSubscribe}
            disabled={isProcessing}
            variant="outline"
            className="w-full h-14 text-lg font-semibold rounded-full border-2 bg-transparent"
            size="lg"
          >
            Other Payment Options
          </Button>
        </div>
      </div>
    </div>
  )
}
