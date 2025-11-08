"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { X } from "lucide-react"
import Image from "next/image"
import { trackShopifyButtonClick, addUTMParameters } from "@/lib/mixpanel"

interface PurchaseScreenProps {
  variant: string
  onComplete: () => void
  onBack: () => void
}

export function PurchaseScreen({ variant, onComplete, onBack }: PurchaseScreenProps) {
  const handleShopifyRedirect = () => {
    // Track Shopify button click
    trackShopifyButtonClick(variant, {
      offer_type: variant === "experiment" ? "one_time_purchase" : "subscription_bundle",
    })

    // A/B test product URLs
    // Experiment: One-time purchase
    // Control: Subscription
    const baseUrl = variant === "experiment" 
      ? "https://blok.so/cart/44304860938380:1"
      : "https://blok.so/cart/44536102879372:1,44378768375948:1"
    
    // Add UTM parameters
    const urlWithUTM = addUTMParameters(baseUrl, variant)
    
    window.open(urlWithUTM, "_blank")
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
          <div className="w-24 h-24 mx-auto flex items-center justify-center">
            <Image src="/logo-blok.svg" alt="Blok" width={160} height={160} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance leading-tight">
            {variant === "experiment" ? "Get Your Blok Card" : "Blok Membership"}
          </h1>
          <p className="text-lg text-muted-foreground">Take back control of your technology today.</p>
        </div>

        <div className="relative w-full max-w-md mx-auto aspect-[4/3]">
          <Image src="/membership-cover.png" alt="Blok Card" fill className="object-contain" />
        </div>

        {variant === "experiment" ? (
          // Experiment: Simple $59.99 card only
          <Card className="p-6 space-y-4 bg-card/50 backdrop-blur">
            <div className="space-y-3">
              <div className="flex justify-between items-center py-4">
                <span className="text-xl font-medium text-foreground">Blok Card</span>
                <span className="text-3xl font-bold text-foreground">$59.99</span>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-center text-sm text-muted-foreground">One-time payment. Nothing more.</p>
            </div>
          </Card>
        ) : (
          // Control: Original bundle with membership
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
                  <span className="text-muted-foreground line-through text-lg">$99.99</span>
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
        )}

        <div className="space-y-3">
          <Button
            onClick={handleShopifyRedirect}
            className="w-full h-14 text-lg font-semibold rounded-full bg-foreground text-background hover:bg-foreground/90"
            size="lg"
          >
            Get Blok Card
          </Button>
        </div>
      </div>
    </div>
  )
}
