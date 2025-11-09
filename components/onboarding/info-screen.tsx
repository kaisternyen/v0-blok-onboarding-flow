"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"

interface InfoScreenProps {
  title: string
  content: string
  image: string
  onContinue: () => void
}

export function InfoScreen({ title, content, image, onContinue }: InfoScreenProps) {
  return (
    <div className="space-y-8 text-center animate-in fade-in duration-500">
      <div className="relative w-full max-w-[90vw] mx-auto aspect-square">
        <Image src={image || "/placeholder.svg"} alt={title} fill className="object-contain" />
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance">{title}</h2>
        <p className="text-base text-muted-foreground max-w-lg mx-auto text-pretty">{content}</p>
      </div>

      <Button
        onClick={onContinue}
        className="w-full max-w-md h-14 text-lg font-semibold rounded-full bg-foreground text-background hover:bg-foreground/90"
        size="lg"
      >
        Continue
      </Button>
    </div>
  )
}
