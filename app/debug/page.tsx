"use client"

import { useState } from "react"
import { PurchaseScreen } from "@/components/onboarding/purchase-screen"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function DebugPage() {
  const [selectedVariant, setSelectedVariant] = useState<"control" | "experiment" | "both">("both")

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">A/B Test Debug Mode</h1>
          <p className="text-muted-foreground mb-4">
            Test both paywall variants side by side or individually
          </p>
          
          <div className="flex gap-4 mb-6">
            <Button
              variant={selectedVariant === "control" ? "default" : "outline"}
              onClick={() => setSelectedVariant("control")}
            >
              Control Only
            </Button>
            <Button
              variant={selectedVariant === "experiment" ? "default" : "outline"}
              onClick={() => setSelectedVariant("experiment")}
            >
              Experiment Only
            </Button>
            <Button
              variant={selectedVariant === "both" ? "default" : "outline"}
              onClick={() => setSelectedVariant("both")}
            >
              Both Side by Side
            </Button>
          </div>

          <div className="text-sm text-muted-foreground">
            <p><strong>Control:</strong> Subscription bundle</p>
            <p><strong>Experiment:</strong> One-time purchase</p>
          </div>
        </div>

        <div className={selectedVariant === "both" ? "grid grid-cols-1 md:grid-cols-2 gap-6" : ""}>
          {(selectedVariant === "control" || selectedVariant === "both") && (
            <Card className="p-4">
              <div className="mb-4">
                <h2 className="text-xl font-semibold mb-2">Control Variant</h2>
                <p className="text-sm text-muted-foreground">Subscription Bundle</p>
              </div>
              <div className="border rounded-lg overflow-hidden">
                <PurchaseScreen
                  variant="control"
                  onComplete={() => {
                    console.log("Control variant purchase completed")
                    alert("Control variant: Purchase flow completed")
                  }}
                  onBack={() => {
                    console.log("Control variant back clicked")
                  }}
                />
              </div>
            </Card>
          )}

          {(selectedVariant === "experiment" || selectedVariant === "both") && (
            <Card className="p-4">
              <div className="mb-4">
                <h2 className="text-xl font-semibold mb-2">Experiment Variant</h2>
                <p className="text-sm text-muted-foreground">One-time Purchase</p>
              </div>
              <div className="border rounded-lg overflow-hidden">
                <PurchaseScreen
                  variant="experiment"
                  onComplete={() => {
                    console.log("Experiment variant purchase completed")
                    alert("Experiment variant: Purchase flow completed")
                  }}
                  onBack={() => {
                    console.log("Experiment variant back clicked")
                  }}
                />
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}


