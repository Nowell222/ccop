"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Leaf } from "lucide-react"

export default function Page() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full space-y-8 text-center">
        {/* Logo */}
        <div className="space-y-3">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
            <Leaf className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground text-balance">Carbon Calculator</h1>
          <p className="text-lg font-medium text-primary tracking-wide">TRACK. REDUCE. LIVE GREEN.</p>
        </div>

        {/* Hero Image Placeholder */}
        <div className="relative w-full h-64 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10 rounded-2xl flex items-center justify-center overflow-hidden">
          <div className="text-8xl">🌍</div>
        </div>

        {/* Tagline */}
        <div className="space-y-6">
          <p className="text-xl text-foreground font-medium text-balance leading-relaxed">
            Understand your environmental impact and discover actionable ways to reduce your carbon footprint.
          </p>

          {/* CTA Button */}
          <Button
            onClick={() => router.push("/calculator")}
            className="w-full md:w-auto px-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 rounded-full text-lg transition-all"
          >
            Start Calculating
          </Button>
        </div>

        {/* Footer Text */}
        <p className="text-sm text-muted-foreground">Every journey to sustainability starts with awareness</p>
      </div>
    </div>
  )
}
