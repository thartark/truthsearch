"use client"

import { Zap, Gauge, Microscope } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ResearchDepth } from "@/lib/types"

interface ResearchDepthSelectorProps {
  value: ResearchDepth
  onChange: (depth: ResearchDepth) => void
  disabled?: boolean
}

const depths: {
  value: ResearchDepth
  label: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  sources: string
}[] = [
  {
    value: "quick",
    label: "Quick",
    description: "Fast analysis with fewer sources",
    icon: Zap,
    sources: "3-5 sources",
  },
  {
    value: "standard",
    label: "Standard",
    description: "Balanced depth and speed",
    icon: Gauge,
    sources: "6-10 sources",
  },
  {
    value: "deep",
    label: "Deep",
    description: "Comprehensive research",
    icon: Microscope,
    sources: "10+ sources",
  },
]

export function ResearchDepthSelector({
  value,
  onChange,
  disabled,
}: ResearchDepthSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">
        Research Depth
      </label>
      <div className="grid grid-cols-3 gap-2">
        {depths.map((depth) => {
          const Icon = depth.icon
          const isSelected = value === depth.value
          return (
            <button
              key={depth.value}
              type="button"
              onClick={() => onChange(depth.value)}
              disabled={disabled}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-lg border p-3 text-center transition-all",
                isSelected
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border bg-card text-muted-foreground hover:border-accent/50 hover:bg-accent/5",
                disabled && "cursor-not-allowed opacity-50"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-sm font-medium">{depth.label}</span>
              <span className="text-[10px] opacity-70">{depth.sources}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
