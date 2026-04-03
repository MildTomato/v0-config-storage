"use client"

import { cn } from "@/lib/utils"
import { GitBranch, Clock, Database } from "lucide-react"

interface Branch {
  id: string
  name: string
  envCount: number
  lastPushed: string
  isSelected?: boolean
}

interface BranchListProps {
  branches: Branch[]
  selectedBranch: string
  onSelectBranch: (id: string) => void
}

export function BranchList({ branches, selectedBranch, onSelectBranch }: BranchListProps) {
  return (
    <div className="space-y-1">
      {branches.map((branch) => (
        <button
          key={branch.id}
          onClick={() => onSelectBranch(branch.id)}
          className={cn(
            "w-full text-left p-3 rounded-lg transition-all",
            selectedBranch === branch.id
              ? "bg-secondary ring-1 ring-border"
              : "hover:bg-secondary/50"
          )}
        >
          <div className="flex items-start gap-3">
            <GitBranch className={cn(
              "w-4 h-4 mt-0.5 shrink-0",
              selectedBranch === branch.id ? "text-accent" : "text-muted-foreground"
            )} />
            <div className="flex-1 min-w-0">
              <p className={cn(
                "font-medium text-sm truncate",
                selectedBranch === branch.id ? "text-foreground" : "text-muted-foreground"
              )}>
                {branch.name}
              </p>
              <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Database className="w-3 h-3" />
                  {branch.envCount} envs
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {branch.lastPushed}
                </span>
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  )
}
