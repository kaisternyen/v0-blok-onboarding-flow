"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

interface PermissionsScreenProps {
  onComplete: () => void
}

export function PermissionsScreen({ onComplete }: PermissionsScreenProps) {
  const handleGrantPermission = () => {
    // In real app, this would trigger browser notification permission
    // For demo, we'll just continue
    onComplete()
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-lg space-y-8 text-center">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Enable push notifications</h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Blok is proven to be 3x more effective when these are on.
          </p>
          <p className="text-sm text-muted-foreground">You can disable this setting any time.</p>
        </div>

        <div className="relative w-full max-w-xs mx-auto aspect-square">
          <Image src="/notification-bell-icon.png" alt="Notifications" fill className="object-contain" />
        </div>

        <Button onClick={handleGrantPermission} className="w-full h-14 text-lg font-semibold rounded-full" size="lg">
          Enable Notifications
        </Button>
      </div>
    </div>
  )
}
