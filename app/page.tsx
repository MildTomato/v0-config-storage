"use client"

import { useState } from "react"
import Variation1 from "@/components/variations/variation-1"
import Variation2 from "@/components/variations/variation-2"
import Variation3 from "@/components/variations/variation-3"
import Variation4 from "@/components/variations/variation-4-new"
import { cn } from "@/lib/utils"

const variations = [
  { id: 1, name: "Dropdown + Pills", description: "Branch dropdown, env as pills" },
  { id: 2, name: "Two Column", description: "Filterable list, starred branches" },
  { id: 3, name: "Terminal", description: "CLI aesthetic, minimal chrome" },
  { id: 4, name: "File Browser", description: "Branch selector, env as files" },
]

export default function Page() {
  const [activeVariation, setActiveVariation] = useState(4)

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
      {activeVariation === 4 && <Variation4 />}
    </div>
  )
}
