"use client"

import { useState } from "react"
import {
  GitBranch,
  ChevronDown,
  ChevronRight,
  Copy,
  Check,
  Clock,
  GitCompare,
  Terminal,
  Rocket,
  Bug,
  Zap,
  Tag,
  Code,
  GitMerge,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Variation 3: Minimal command-line aesthetic
// Branch as dropdown, env as inline radio, config as clean tree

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

const branchTypeConfig: Record<string, { icon: typeof GitBranch; color: string }> = {
  production: { icon: Rocket, color: "text-green-400" },
  staging: { icon: GitMerge, color: "text-blue-400" },
  feature: { icon: Code, color: "text-violet-400" },
  bugfix: { icon: Bug, color: "text-orange-400" },
  hotfix: { icon: Zap, color: "text-red-400" },
  release: { icon: Tag, color: "text-cyan-400" },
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

export default function Variation3() {
  const [selectedBranch, setSelectedBranch] = useState("feat/user-auth-oauth2")
  const [selectedEnv, setSelectedEnv] = useState("preview")
  const [copied, setCopied] = useState(false)
  const [expandedSections, setExpandedSections] = useState<string[]>(["api", "auth", "external", "github"])
  const [branchDropdownOpen, setBranchDropdownOpen] = useState(false)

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
      return <span className="text-green-400">{value}</span>
    }
    if (typeof value === "number") {
      return <span className="text-cyan-400">{value}</span>
    }
    if (typeof value === "boolean") {
      return <span className={value ? "text-green-400" : "text-red-400"}>{value.toString()}</span>
    }
    if (Array.isArray(value)) {
      return (
        <span className="text-foreground/60">
          [{value.map((item, i) => (
            <span key={i}>
              {renderValue(item)}
              {i < value.length - 1 && <span className="text-foreground/30">, </span>}
            </span>
          ))}]
        </span>
      )
    }
    if (typeof value === "object" && value !== null) {
      const sectionKey = key || ""
      return (
        <div className="ml-6">
          {Object.entries(value).map(([k, v]) => {
            const isObject = typeof v === "object" && v !== null && !Array.isArray(v)
            const fullKey = sectionKey ? `${sectionKey}.${k}` : k
            const isSectionExpanded = expandedSections.includes(fullKey)

            return (
              <div key={k} className="leading-relaxed">
                {isObject ? (
                  <>
                    <button
                      onClick={() => toggleSection(fullKey)}
                      className="flex items-center gap-2 hover:text-foreground transition-colors text-foreground/70"
                    >
                      {isSectionExpanded ? (
                        <ChevronDown className="w-3 h-3" />
                      ) : (
                        <ChevronRight className="w-3 h-3" />
                      )}
                      <span className="text-yellow-400">[{k}]</span>
                    </button>
                    {isSectionExpanded && renderValue(v, fullKey)}
                  </>
                ) : (
                  <div className="flex items-center gap-2 ml-5">
                    <span className="text-foreground/50">{k}</span>
                    <span className="text-foreground/30">=</span>
                    {renderValue(v)}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )
    }
    return null
  }

  const currentBranch = branches.find((b) => b.name === selectedBranch)

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-foreground">
      {/* Compact top bar */}
      <header className="border-b border-border/50 bg-[#0a0a0a]">
        <div className="flex items-center justify-between px-4 h-12">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-foreground/80">
              <Terminal className="w-4 h-4" />
              <span className="font-mono text-sm">config-storage</span>
            </div>

            {/* Branch dropdown */}
            <div className="relative">
              {(() => {
                const config = currentBranch ? branchTypeConfig[currentBranch.type] : null
                const Icon = config?.icon || GitBranch
                return (
                  <button
                    onClick={() => setBranchDropdownOpen(!branchDropdownOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <Icon className={cn("w-3.5 h-3.5", config?.color || "text-foreground/60")} />
                    <span className="font-mono text-sm">{selectedBranch}</span>
                    <ChevronDown className="w-3 h-3 text-foreground/40" />
                  </button>
                )
              })()}

              {branchDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setBranchDropdownOpen(false)}
                  />
                  <div className="absolute top-full left-0 mt-1 w-80 bg-[#141414] border border-border/50 rounded-lg shadow-xl z-20 overflow-hidden">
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
                            "w-full text-left px-3 py-2.5 hover:bg-white/5 transition-colors flex items-center justify-between",
                            selectedBranch === branch.name && "bg-white/5"
                          )}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <Icon className={cn("w-3.5 h-3.5 shrink-0", config?.color)} />
                            <span className="font-mono text-sm truncate">{branch.name}</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-foreground/40 shrink-0 ml-2">
                            <span className={cn("font-mono", config?.color)}>{branch.type}</span>
                            <span>{branch.lastPushed}</span>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Env inline selector */}
            <div className="flex items-center gap-1 font-mono text-sm">
              <span className="text-foreground/40">env:</span>
              {envLayers.map((env, i) => (
                <span key={env} className="flex items-center">
                  <button
                    onClick={() => setSelectedEnv(env)}
                    className={cn(
                      "transition-colors",
                      selectedEnv === env
                        ? "text-green-400"
                        : "text-foreground/40 hover:text-foreground/70"
                    )}
                  >
                    {env}
                  </button>
                  {i < envLayers.length - 1 && <span className="text-foreground/20 mx-1">|</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-foreground/40 font-mono">
              <Clock className="w-3 h-3" />
              <span>{currentBranch?.lastPushed}</span>
            </div>
            <button className="text-foreground/40 hover:text-foreground/70 transition-colors">
              <GitCompare className="w-4 h-4" />
            </button>
            <button
              onClick={handleCopy}
              className="text-foreground/40 hover:text-foreground/70 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Config content - full width, clean */}
      <main className="p-6 max-w-4xl">
        <div className="font-mono text-sm leading-relaxed">
          {Object.entries(configData).map(([key, value]) => {
            const isObject = typeof value === "object" && value !== null && !Array.isArray(value)
            const isExpanded = expandedSections.includes(key)

            return (
              <div key={key}>
                {isObject ? (
                  <>
                    <button
                      onClick={() => toggleSection(key)}
                      className="flex items-center gap-2 hover:text-foreground transition-colors text-foreground/70"
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-3 h-3" />
                      ) : (
                        <ChevronRight className="w-3 h-3" />
                      )}
                      <span className="text-yellow-400">[{key}]</span>
                    </button>
                    {isExpanded && renderValue(value, key)}
                  </>
                ) : (
                  <div className="flex items-center gap-2 ml-5">
                    <span className="text-foreground/50">{key}</span>
                    <span className="text-foreground/30">=</span>
                    {renderValue(value)}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}
