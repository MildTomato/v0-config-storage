"use client"

import { useState } from "react"
import Variation1 from "@/components/variations/variation-1"
import Variation2 from "@/components/variations/variation-2"
import Variation3 from "@/components/variations/variation-3"
import { cn } from "@/lib/utils"

const variations = [
  {
    id: 1,
    name: "Horizontal Tabs",
    description: "Branch tabs at top, env pills inline",
  },
  {
    id: 2,
    name: "Two Column",
    description: "Branch list left, segmented env control",
  },
  {
    id: 3,
    name: "Terminal",
    description: "Minimal CLI aesthetic, dropdown + inline env",
  },
]

export default function Page() {
  const [activeVariation, setActiveVariation] = useState(1)

  return (
    <div className="min-h-screen bg-background">
      {/* Variation selector - fixed bottom */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center gap-1 bg-card/95 backdrop-blur border border-border rounded-full p-1 shadow-lg">
          {variations.map((v) => (
            <button
              key={v.id}
              onClick={() => setActiveVariation(v.id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                activeVariation === v.id
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {v.name}
            </button>
          ))}
        </div>
      </div>

      {/* Render active variation */}
      {activeVariation === 1 && <Variation1 />}
      {activeVariation === 2 && <Variation2 />}
      {activeVariation === 3 && <Variation3 />}
    </div>
  )
}
