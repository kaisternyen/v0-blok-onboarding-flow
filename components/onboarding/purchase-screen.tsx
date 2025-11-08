"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { X } from "lucide-react"
import Image from "next/image"

interface PurchaseScreenProps {
  onComplete: () => void
  onBack: () => void
}

export function PurchaseScreen({ onComplete, onBack }: PurchaseScreenProps) {
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePurchase = async () => {
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    onComplete()
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-end">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-6 space-y-8">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-primary flex items-center justify-center">
            <span className="text-3xl font-bold text-primary-foreground">B</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">Blok Membership</h1>
          <p className="text-lg text-muted-foreground">Take back control of your technology today.</p>
        </div>

        <div className="relative w-full max-w-md mx-auto aspect-square">
          <Image src="/premium-black-card-product-shot.jpg" alt="Blok Card" fill className="object-contain" />
        </div>

        <Card className="p-6 space-y-4 bg-card/50 backdrop-blur">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-foreground">Blok Card</span>
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground line-through">$39.99</span>
                <span className="text-lg font-bold text-foreground">FREE</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-foreground">Shipping</span>
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground line-through">$9.99</span>
                <span className="text-lg font-bold text-foreground">FREE</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-foreground">Lifetime Warranty</span>
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground line-through">$9.99</span>
                <span className="text-lg font-bold text-foreground">FREE</span>
              </div>
            </div>
            <div className="flex justify-between items-start pt-3 border-t border-border">
              <div>
                <div className="font-medium text-foreground">1 Year Prepaid Membership</div>
                <div className="text-sm text-muted-foreground">Schedules, Analytics & More</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground line-through">$99.99</span>
                <span className="text-xl font-bold text-foreground">$59.99</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-foreground">Due Today</span>
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground line-through text-lg">$159.96</span>
                <span className="text-2xl font-bold text-foreground">$59.99</span>
              </div>
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <Button
            onClick={handlePurchase}
            disabled={isProcessing}
            className="w-full h-14 text-lg font-semibold rounded-full bg-foreground text-background hover:bg-foreground/90"
            size="lg"
          >
            {isProcessing ? "Processing..." : "􀣵 Pay with Apple Pay"}
          </Button>
          <Button
            onClick={handlePurchase}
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
