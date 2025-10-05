"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Utensils, ShoppingBag, Trash2 } from "lucide-react"
import type { EmissionData } from "@/app/calculator/page"

type Props = {
  data: EmissionData["lifestyle"]
  onUpdate: (data: EmissionData["lifestyle"]) => void
  onNext: () => void
  onBack: () => void
}

export function LifestyleForm({ data, onUpdate, onNext, onBack }: Props) {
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
          <Utensils className="w-5 h-5 text-primary mt-1" />
          <div className="flex-1">
            <Label htmlFor="meatMeals" className="text-foreground">
              Meat-based meals per week
            </Label>
            <Input
              id="meatMeals"
              type="number"
              min="0"
              max="21"
              value={formData.meatMeals}
              onChange={(e) => setFormData({ ...formData, meatMeals: Number(e.target.value) })}
              className="mt-1.5"
              placeholder="e.g., 10"
            />
            <p className="text-sm text-muted-foreground mt-1">Out of 21 meals per week</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <ShoppingBag className="w-5 h-5 text-primary mt-1" />
          <div className="flex-1">
            <Label htmlFor="localFood" className="text-foreground">
              Local/seasonal food percentage
            </Label>
            <Input
              id="localFood"
              type="number"
              min="0"
              max="100"
              value={formData.localFood}
              onChange={(e) => setFormData({ ...formData, localFood: Number(e.target.value) })}
              className="mt-1.5"
              placeholder="e.g., 50"
            />
            <p className="text-sm text-muted-foreground mt-1">Percentage of food from local sources</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Trash2 className="w-5 h-5 text-primary mt-1" />
          <div className="flex-1">
            <Label htmlFor="waste" className="text-foreground">
              Waste generated (lbs per week)
            </Label>
            <Input
              id="waste"
              type="number"
              min="0"
              value={formData.waste}
              onChange={(e) => setFormData({ ...formData, waste: Number(e.target.value) })}
              className="mt-1.5"
              placeholder="e.g., 20"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="button" onClick={onBack} variant="outline" className="flex-1 bg-transparent">
          Back
        </Button>
        <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
          Calculate Results
        </Button>
      </div>
    </form>
  )
}
