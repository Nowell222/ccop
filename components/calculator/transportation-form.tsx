"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Car, Bus, Plane } from "lucide-react"
import type { EmissionData } from "@/app/calculator/page"

type Props = {
  data: EmissionData["transportation"]
  onUpdate: (data: EmissionData["transportation"]) => void
  onNext: () => void
}

export function TransportationForm({ data, onUpdate, onNext }: Props) {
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
          <Car className="w-5 h-5 text-primary mt-1" />
          <div className="flex-1 space-y-3">
            <div>
              <Label htmlFor="carMiles" className="text-foreground">
                Miles driven per month
              </Label>
              <Input
                id="carMiles"
                type="number"
                min="0"
                value={formData.carMiles}
                onChange={(e) => setFormData({ ...formData, carMiles: Number(e.target.value) })}
                className="mt-1.5"
                placeholder="e.g., 500"
              />
            </div>
            <div>
              <Label htmlFor="carType" className="text-foreground">
                Vehicle type
              </Label>
              <Select value={formData.carType} onValueChange={(value) => setFormData({ ...formData, carType: value })}>
                <SelectTrigger id="carType" className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="electric">Electric</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                  <SelectItem value="average">Average Car</SelectItem>
                  <SelectItem value="suv">SUV/Truck</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Bus className="w-5 h-5 text-primary mt-1" />
          <div className="flex-1">
            <Label htmlFor="publicTransit" className="text-foreground">
              Public transit miles per month
            </Label>
            <Input
              id="publicTransit"
              type="number"
              min="0"
              value={formData.publicTransitMiles}
              onChange={(e) => setFormData({ ...formData, publicTransitMiles: Number(e.target.value) })}
              className="mt-1.5"
              placeholder="e.g., 100"
            />
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Plane className="w-5 h-5 text-primary mt-1" />
          <div className="flex-1">
            <Label htmlFor="flights" className="text-foreground">
              Round-trip flights per year
            </Label>
            <Input
              id="flights"
              type="number"
              min="0"
              value={formData.flights}
              onChange={(e) => setFormData({ ...formData, flights: Number(e.target.value) })}
              className="mt-1.5"
              placeholder="e.g., 4"
            />
          </div>
        </div>
      </div>

      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
        Continue
      </Button>
    </form>
  )
}
