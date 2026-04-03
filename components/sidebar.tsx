"use client"

import { cn } from "@/lib/utils"
import {
  Home,
  GitBranch,
  GitMerge,
  Key,
  Database,
  Github,
  ExternalLink,
  Settings,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navItems = [
  { label: "Branches", icon: GitBranch, href: "#" },
  { label: "Merge requests", icon: GitMerge, href: "#" },
  { label: "Environment Variables", icon: Key, href: "#" },
  { label: "Config Storage", icon: Database, href: "#", active: true },
]

const configureItems = [
  { label: "GitHub Integration", icon: Github, href: "#", external: true, status: "Not connected" },
]

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-border bg-sidebar flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
            <GitBranch className="w-4 h-4 text-accent" />
          </div>
          <span className="font-semibold text-foreground">Branching</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 overflow-y-auto">
        <div className="mb-6">
          <p className="text-xs font-medium text-muted-foreground px-3 mb-2 uppercase tracking-wider">
            Manage
          </p>
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                    item.active
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium text-muted-foreground px-3 mb-2 uppercase tracking-wider">
            Configure
          </p>
          <ul className="space-y-1">
            {configureItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-4 h-4" />
                    <div>
                      <p>{item.label}</p>
                      {item.status && (
                        <p className="text-xs text-muted-foreground/70">{item.status}</p>
                      )}
                    </div>
                  </div>
                  {item.external && <ExternalLink className="w-3.5 h-3.5" />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </aside>
  )
}
