"use client"

import { useState } from "react"
import {
  GitBranch,
  ChevronDown,
  ChevronRight,
  Copy,
  Check,
  Clock,
  Layers,
  GitCompare,
  Search,
  Rocket,
  Bug,
  Zap,
  Tag,
  Code,
  GitMerge,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Variation 1: Horizontal branch tabs + inline env toggle
// Clean single-panel layout with branch/env as top-level navigation

const branches = [
  { name: "main", envs: 3, lastPushed: "2h ago", type: "production" },
  { name: "develop", envs: 2, lastPushed: "45m ago", type: "staging" },
  { name: "feat/user-auth-oauth2", envs: 2, lastPushed: "16m ago", type: "feature" },
  { name: "feat/dashboard-redesign", envs: 2, lastPushed: "3h ago", type: "feature" },
  { name: "feat/billing-stripe-integration", envs: 1, lastPushed: "5h ago", type: "feature" },
  { name: "fix/api-rate-limiting", envs: 1, lastPushed: "1d ago", type: "bugfix" },
  { name: "hotfix/security-patch-2.1.1", envs: 3, lastPushed: "6h ago", type: "hotfix" },
  { name: "release/v2.2.0", envs: 3, lastPushed: "12h ago", type: "release" },
]

const envLayers = ["base", "preview", "production"]

const branchTypeConfig: Record<string, { icon: typeof GitBranch; color: string; label: string }> = {
  production: { icon: Rocket, color: "text-emerald-400 bg-emerald-400/10", label: "PROD" },
  staging: { icon: GitMerge, color: "text-blue-400 bg-blue-400/10", label: "STG" },
  feature: { icon: Code, color: "text-violet-400 bg-violet-400/10", label: "FEAT" },
  bugfix: { icon: Bug, color: "text-orange-400 bg-orange-400/10", label: "FIX" },
  hotfix: { icon: Zap, color: "text-red-400 bg-red-400/10", label: "HOT" },
  release: { icon: Tag, color: "text-cyan-400 bg-cyan-400/10", label: "REL" },
  refactor: { icon: GitBranch, color: "text-amber-400 bg-amber-400/10", label: "REF" },
}

const configData = {
  project_id: "plgwxrdtjycuupfwqqfr",
  production_branch: "main",
  workflow_profile: "branching-remote",
  schema_management: "declarative",
  config_source: "code",
  api: {
    schemas: ["public", "graphql_public"],
    extra_search_path: ["public", "extensions"],
    max_rows: 100,
  },
  auth: {
    site_url: "http://localhost:3000",
    jwt_expiry: 3600,
    enable_signup: true,
    enable_anonymous_sign_ins: true,
    external: {
      github: {
        enabled: true,
        client_id: "Ov23liABC123DEF456GH",
        secret: "ghp_aBcDeFgHiJkLmNoPqRsTuVwXyZ123456789",
      },
    },
  },
}

export default function Variation1() {
  const [selectedBranch, setSelectedBranch] = useState("feat/user-auth-oauth2")
  const [branchDropdownOpen, setBranchDropdownOpen] = useState(false)
  const [selectedEnv, setSelectedEnv] = useState("preview")
  const [copied, setCopied] = useState(false)
  const [expandedSections, setExpandedSections] = useState<string[]>(["api", "auth", "external", "github"])

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    )
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(configData, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const renderValue = (value: unknown, key?: string): React.ReactNode => {
    if (typeof value === "string") {
      return <span className="text-emerald-400">&quot;{value}&quot;</span>
    }
    if (typeof value === "number") {
      return <span className="text-amber-400">{value}</span>
    }
    if (typeof value === "boolean") {
      return <span className="text-sky-400">{value.toString()}</span>
    }
    if (Array.isArray(value)) {
      return (
        <span className="text-muted-foreground">
          [
          {value.map((item, i) => (
            <span key={i}>
              {renderValue(item)}
              {i < value.length - 1 && ", "}
            </span>
          ))}
          ]
        </span>
      )
    }
    if (typeof value === "object" && value !== null) {
      const sectionKey = key || ""
      const isExpanded = expandedSections.includes(sectionKey)
      return (
        <div className="ml-4">
          {Object.entries(value).map(([k, v]) => {
            const isObject = typeof v === "object" && v !== null && !Array.isArray(v)
            const fullKey = sectionKey ? `${sectionKey}.${k}` : k
            const isSectionExpanded = expandedSections.includes(fullKey)

            return (
              <div key={k} className="flex items-start gap-1 py-0.5">
                {isObject ? (
                  <button
                    onClick={() => toggleSection(fullKey)}
                    className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {isSectionExpanded ? (
                      <ChevronDown className="w-3 h-3" />
                    ) : (
                      <ChevronRight className="w-3 h-3" />
                    )}
                    <span className="text-foreground/80">{k}:</span>
                  </button>
                ) : (
                  <span className="text-foreground/80 ml-4">{k}:</span>
                )}
                {isObject ? (
                  isSectionExpanded ? (
                    renderValue(v, fullKey)
                  ) : (
                    <span className="text-muted-foreground text-sm">{"{...}"}</span>
                  )
                ) : (
                  <span className="ml-1">{renderValue(v)}</span>
                )}
              </div>
            )
          })}
        </div>
      )
    }
    return null
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar with branch tabs */}
      <header className="border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center justify-between px-6 h-14">
          <div className="flex items-center gap-6">
            <h1 className="text-lg font-semibold">Config Storage</h1>
            
            {/* Branch dropdown selector */}
            <div className="relative">
              <button
                onClick={() => setBranchDropdownOpen(!branchDropdownOpen)}
                className="flex items-center gap-2 px-3 py-2 bg-secondary/50 hover:bg-secondary/70 rounded-lg transition-colors"
              >
                <GitBranch className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">{selectedBranch}</span>
                {(() => {
                  const branch = branches.find(b => b.name === selectedBranch)
                  const config = branch ? branchTypeConfig[branch.type] : null
                  if (config) {
                    return (
                      <span className={cn("text-[10px] px-1.5 py-0.5 rounded font-medium", config.color)}>
                        {config.label}
                      </span>
                    )
                  }
                  return null
                })()}
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>

              {branchDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setBranchDropdownOpen(false)} />
                  <div className="absolute top-full left-0 mt-2 w-80 bg-card border border-border rounded-xl shadow-xl z-20 overflow-hidden">
                    <div className="p-2 border-b border-border">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <input
                          type="text"
                          placeholder="Filter branches..."
                          className="w-full bg-secondary/50 border-0 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                        />
                      </div>
                    </div>
                    <div className="max-h-80 overflow-auto p-1">
                      {branches.map((branch) => {
                        const config = branchTypeConfig[branch.type]
                        const Icon = config?.icon || GitBranch
                        return (
                          <button
                            key={branch.name}
                            onClick={() => {
                              setSelectedBranch(branch.name)
                              setBranchDropdownOpen(false)
                            }}
                            className={cn(
                              "w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-center justify-between group",
                              selectedBranch === branch.name ? "bg-accent/10" : "hover:bg-secondary/50"
                            )}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <Icon className={cn("w-4 h-4 shrink-0", config?.color.split(" ")[0])} />
                              <span className="font-medium truncate">{branch.name}</span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className={cn("text-[10px] px-1.5 py-0.5 rounded font-medium", config?.color)}>
                                {config?.label}
                              </span>
                              <span className="text-xs text-muted-foreground">{branch.lastPushed}</span>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search config..."
                className="bg-secondary/50 border-0 rounded-lg pl-9 pr-4 py-2 text-sm w-64 focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="p-6">
        {/* Branch info + env selector row */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            {(() => {
              const branch = branches.find((b) => b.name === selectedBranch)
              return (
                <>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Last pushed {branch?.lastPushed}</span>
                  </div>
                  <span className="text-border">|</span>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Layers className="w-4 h-4" />
                    <span>{branch?.envs} environments</span>
                  </div>
                </>
              )
            })()}
          </div>

          <div className="flex items-center gap-3">
            {/* Env layer pills */}
            <div className="flex items-center gap-1">
              {envLayers.map((env) => (
                <button
                  key={env}
                  onClick={() => setSelectedEnv(env)}
                  className={cn(
                    "px-3 py-1 rounded-full text-sm font-medium transition-all",
                    selectedEnv === env
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  {env}
                </button>
              ))}
            </div>
            <span className="text-border">|</span>
            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <GitCompare className="w-4 h-4" />
              Compare
            </button>
          </div>
        </div>

        {/* Config viewer - flat layout */}
        <div className="bg-card rounded-xl border border-border">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">
                {selectedBranch} / {selectedEnv}
              </span>
              <span className="text-xs text-muted-foreground">supabase/config.toml</span>
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <div className="p-4 font-mono text-sm overflow-auto max-h-[calc(100vh-280px)]">
            {Object.entries(configData).map(([key, value]) => {
              const isObject = typeof value === "object" && value !== null && !Array.isArray(value)
              const isExpanded = expandedSections.includes(key)

              return (
                <div key={key} className="py-0.5">
                  {isObject ? (
                    <>
                      <button
                        onClick={() => toggleSection(key)}
                        className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                        <span className="text-foreground/80">{key}:</span>
                      </button>
                      {isExpanded && renderValue(value, key)}
                    </>
                  ) : (
                    <div className="flex items-center gap-1 ml-4">
                      <span className="text-foreground/80">{key}:</span>
                      <span className="ml-1">{renderValue(value)}</span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
