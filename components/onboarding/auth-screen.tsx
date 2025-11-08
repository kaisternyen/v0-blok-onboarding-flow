"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronLeft } from "lucide-react"

interface AuthScreenProps {
  onComplete: () => void
  onBack: () => void
}

export function AuthScreen({ onComplete, onBack }: AuthScreenProps) {
  const [email, setEmail] = useState("")
  const [otp, setOtp] = useState("")
  const [step, setStep] = useState<"email" | "otp">("email")
  const [isLoading, setIsLoading] = useState(false)

  const handleSendOtp = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoading(false)
    setStep("otp")
  }

  const handleVerifyOtp = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoading(false)
    onComplete()
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ChevronLeft className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {step === "email" ? "Save your progress" : "Enter verification code"}
            </h2>
            <p className="text-lg text-muted-foreground">
              {step === "email" ? "Enter your email below" : `We sent a code to ${email}`}
            </p>
          </div>

          {step === "email" ? (
            <div className="space-y-4">
              <Input
                type="email"
                placeholder="dani@blok.so"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-14 text-lg rounded-2xl bg-card border-2"
              />
              <Button
                onClick={handleSendOtp}
                disabled={!email || isLoading}
                className="w-full h-14 text-lg font-semibold rounded-full"
                size="lg"
              >
                {isLoading ? "Sending..." : "Continue"}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <Input
                type="text"
                placeholder="000000"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                className="h-14 text-lg text-center tracking-widest rounded-2xl bg-card border-2"
                maxLength={6}
              />
              <Button
                onClick={handleVerifyOtp}
                disabled={otp.length !== 6 || isLoading}
                className="w-full h-14 text-lg font-semibold rounded-full"
                size="lg"
              >
                {isLoading ? "Verifying..." : "Verify"}
              </Button>
              <Button variant="ghost" onClick={() => setStep("email")} className="w-full">
                Resend code
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
