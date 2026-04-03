"use client"

import { cn } from "@/lib/utils"
import { Layers, Check } from "lucide-react"

interface EnvLayer {
  id: string
  name: string
  type: "base" | "preview" | "production"
}

interface EnvLayersProps {
  layers: EnvLayer[]
  selectedLayer: string
  onSelectLayer: (id: string) => void
}

export function EnvLayers({ layers, selectedLayer, onSelectLayer }: EnvLayersProps) {
  const getTypeStyles = (type: EnvLayer["type"], isSelected: boolean) => {
    if (isSelected) {
      return "bg-accent text-accent-foreground"
    }
    switch (type) {
      case "production":
        return "hover:bg-secondary/50"
      case "preview":
        return "hover:bg-secondary/50"
      default:
        return "hover:bg-secondary/50"
    }
  }

  return (
    <div className="space-y-1">
      {layers.map((layer) => (
        <button
          key={layer.id}
          onClick={() => onSelectLayer(layer.id)}
          className={cn(
            "w-full text-left px-3 py-2.5 rounded-lg transition-all flex items-center justify-between",
            getTypeStyles(layer.type, selectedLayer === layer.id)
          )}
        >
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4" />
            <span className="text-sm font-medium capitalize">{layer.name}</span>
          </div>
          {selectedLayer === layer.id && (
            <Check className="w-4 h-4" />
          )}
        </button>
      ))}
    </div>
  )
}
