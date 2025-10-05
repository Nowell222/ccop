"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Zap, Flame, Sun } from "lucide-react"
import type { EmissionData } from "@/app/calculator/page"

type Props = {
  data: EmissionData["energy"]
  onUpdate: (data: EmissionData["energy"]) => void
  onNext: () => void
  onBack: () => void
}

export function EnergyForm({ data, onUpdate, onNext, onBack }: Props) {
  const [formData, setFormData] = useState(data)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onUpdate(formData)
    onNext()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <Zap className="w-5 h-5 text-primary mt-1" />
          <div className="flex-1">
            <Label htmlFor="electricity" className="text-foreground">
              Electricity usage (kWh per month)
            </Label>
            <Input
              id="electricity"
              type="number"
              min="0"
              value={formData.electricity}
              onChange={(e) => setFormData({ ...formData, electricity: Number(e.target.value) })}
              className="mt-1.5"
              placeholder="e.g., 900"
            />
            <p className="text-sm text-muted-foreground mt-1">Check your utility bill for this information</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Flame className="w-5 h-5 text-primary mt-1" />
          <div className="flex-1">
            <Label htmlFor="naturalGas" className="text-foreground">
              Natural gas usage (therms per month)
            </Label>
            <Input
              id="naturalGas"
              type="number"
              min="0"
              value={formData.naturalGas}
              onChange={(e) => setFormData({ ...formData, naturalGas: Number(e.target.value) })}
              className="mt-1.5"
              placeholder="e.g., 50"
            />
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Sun className="w-5 h-5 text-primary mt-1" />
          <div className="flex-1">
            <Label htmlFor="renewable" className="text-foreground">
              Renewable energy percentage
            </Label>
            <Input
              id="renewable"
              type="number"
              min="0"
              max="100"
              value={formData.renewablePercent}
              onChange={(e) => setFormData({ ...formData, renewablePercent: Number(e.target.value) })}
              className="mt-1.5"
              placeholder="e.g., 20"
            />
            <p className="text-sm text-muted-foreground mt-1">Percentage of energy from renewable sources</p>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="button" onClick={onBack} variant="outline" className="flex-1 bg-transparent">
          Back
        </Button>
        <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
          Continue
        </Button>
      </div>
    </form>
  )
}
