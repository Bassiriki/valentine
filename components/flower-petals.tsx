"use client"

import { useEffect, useState } from "react"

interface Petal {
  id: number
  left: number
  delay: number
  duration: number
  size: number
  rotation: number
  color: string
}

const petalColors = [
  "#f472b6",
  "#fb7185",
  "#fda4af",
  "#fecdd3",
  "#f9a8d4",
  "#f0abfc",
]

export function FlowerPetals() {
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    const generated: Petal[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 8 + Math.random() * 10,
      size: 12 + Math.random() * 18,
      rotation: Math.random() * 360,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
    }))
    setPetals(generated)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-petal-fall"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
          }}
        >
          <svg
            width={petal.size}
            height={petal.size}
            viewBox="0 0 24 24"
            style={{
              transform: `rotate(${petal.rotation}deg)`,
              color: petal.color,
            }}
          >
            <ellipse cx="12" cy="8" rx="5" ry="8" fill="currentColor" opacity="0.8" />
            <ellipse cx="12" cy="16" rx="4" ry="6" fill="currentColor" opacity="0.6" />
          </svg>
        </div>
      ))}
    </div>
  )
}
