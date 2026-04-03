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
  MoreHorizontal,
  Filter,
  Star,
  Rocket,
  Bug,
  Zap,
  Tag,
  Code,
  GitMerge,
  RefreshCw,
} from "lucide-react"
import { cn } from "@/lib/utils"

// Variation 2: Command palette style with branch dropdown + segmented env control
// Two-column layout: branch list left, config right

const branches = [
  { name: "main", envs: 3, lastPushed: "2h ago", type: "production", starred: true },
  { name: "develop", envs: 2, lastPushed: "45m ago", type: "staging", starred: true },
  { name: "feat/user-auth-oauth2", envs: 2, lastPushed: "16m ago", type: "feature", starred: true },
  { name: "feat/dashboard-redesign", envs: 2, lastPushed: "3h ago", type: "feature", starred: false },
  { name: "feat/billing-stripe-integration", envs: 1, lastPushed: "5h ago", type: "feature", starred: false },
  { name: "feat/notifications-system", envs: 2, lastPushed: "1d ago", type: "feature", starred: false },
  { name: "fix/api-rate-limiting", envs: 1, lastPushed: "1d ago", type: "bugfix", starred: false },
  { name: "fix/memory-leak-websocket", envs: 1, lastPushed: "2d ago", type: "bugfix", starred: false },
  { name: "hotfix/security-patch-2.1.1", envs: 3, lastPushed: "6h ago", type: "hotfix", starred: true },
  { name: "release/v2.2.0", envs: 3, lastPushed: "12h ago", type: "release", starred: false },
  { name: "refactor/db-schema-migrations", envs: 2, lastPushed: "3d ago", type: "refactor", starred: false },
]

const envLayers = ["base", "preview", "production"]

const branchTypeConfig: Record<string, { icon: typeof GitBranch; color: string; bg: string }> = {
  production: { icon: Rocket, color: "text-emerald-400", bg: "bg-emerald-400/10" },
  staging: { icon: GitMerge, color: "text-blue-400", bg: "bg-blue-400/10" },
  feature: { icon: Code, color: "text-violet-400", bg: "bg-violet-400/10" },
  bugfix: { icon: Bug, color: "text-orange-400", bg: "bg-orange-400/10" },
  hotfix: { icon: Zap, color: "text-red-400", bg: "bg-red-400/10" },
  release: { icon: Tag, color: "text-cyan-400", bg: "bg-cyan-400/10" },
  refactor: { icon: RefreshCw, color: "text-amber-400", bg: "bg-amber-400/10" },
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

export default function Variation2() {
  const [selectedBranch, setSelectedBranch] = useState("feat/user-auth-oauth2")
  const [selectedEnv, setSelectedEnv] = useState("preview")
  const [copied, setCopied] = useState(false)
  const [expandedSections, setExpandedSections] = useState<string[]>(["api", "auth", "external", "github"])
  const [branchFilter, setBranchFilter] = useState("")

  const filteredBranches = branches.filter((b) =>
    b.name.toLowerCase().includes(branchFilter.toLowerCase())
  )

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

  const renderValue = (value: unknown, key?: string, depth = 0): React.ReactNode => {
    if (typeof value === "string") {
      return <span className="text-teal-400">&quot;{value}&quot;</span>
    }
    if (typeof value === "number") {
      return <span className="text-orange-400">{value}</span>
    }
    if (typeof value === "boolean") {
      return <span className="text-violet-400">{value.toString()}</span>
    }
    if (Array.isArray(value)) {
      return (
        <span className="text-muted-foreground">
          [{value.map((item, i) => (
            <span key={i}>
              {renderValue(item)}
              {i < value.length - 1 && ", "}
            </span>
          ))}]
        </span>
      )
    }
    if (typeof value === "object" && value !== null) {
      const sectionKey = key || ""
      return (
        <div className="border-l border-border/50 ml-2 pl-3">
          {Object.entries(value).map(([k, v]) => {
            const isObject = typeof v === "object" && v !== null && !Array.isArray(v)
            const fullKey = sectionKey ? `${sectionKey}.${k}` : k
            const isSectionExpanded = expandedSections.includes(fullKey)

            return (
              <div key={k} className="py-0.5">
                {isObject ? (
                  <>
                    <button
                      onClick={() => toggleSection(fullKey)}
                      className="flex items-center gap-1.5 text-foreground/70 hover:text-foreground transition-colors group"
                    >
                      <span className="w-4 h-4 flex items-center justify-center rounded bg-secondary/50 group-hover:bg-secondary">
                        {isSectionExpanded ? (
                          <ChevronDown className="w-3 h-3" />
                        ) : (
                          <ChevronRight className="w-3 h-3" />
                        )}
                      </span>
                      <span className="font-medium">{k}</span>
                    </button>
                    {isSectionExpanded && renderValue(v, fullKey, depth + 1)}
                  </>
                ) : (
                  <div className="flex items-center gap-2 ml-5">
                    <span className="text-foreground/60">{k}</span>
                    <span className="text-muted-foreground">=</span>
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

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Left panel - branch list */}
      <aside className="w-72 border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <h1 className="text-lg font-semibold mb-3">Config Storage</h1>
          <div className="relative">
            <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Filter branches..."
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="w-full bg-secondary/30 border border-border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-ring"
            />
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="p-2">
            {filteredBranches.map((branch) => {
              const config = branchTypeConfig[branch.type]
              const Icon = config?.icon || GitBranch
              return (
                <button
                  key={branch.name}
                  onClick={() => setSelectedBranch(branch.name)}
                  className={cn(
                    "w-full text-left px-3 py-2.5 rounded-lg transition-all group",
                    selectedBranch === branch.name
                      ? "bg-accent/10 text-foreground"
                      : "hover:bg-secondary/50 text-foreground/80"
                  )}
                >
                  <div className="flex items-center gap-2">
                    {branch.starred ? (
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                    ) : (
                      <span className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <Icon className={cn("w-4 h-4 shrink-0", config?.color)} />
                    <span className="font-medium truncate">{branch.name}</span>
                  </div>
                  <div className="flex items-center justify-between mt-1 ml-7">
                    <div className="flex items-center gap-2">
                      <span className={cn("text-[10px] px-1.5 py-0.5 rounded font-medium", config?.color, config?.bg)}>
                        {branch.type.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{branch.envs} envs</span>
                      <span>{branch.lastPushed}</span>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </aside>

      {/* Right panel - config viewer */}
      <main className="flex-1 flex flex-col">
        {/* Header with env selector */}
        <header className="px-6 py-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-accent" />
              <span className="font-semibold">{selectedBranch}</span>
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span>{branches.find((b) => b.name === selectedBranch)?.lastPushed}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Segmented control for env */}
            <div className="flex items-center bg-secondary/30 rounded-lg p-0.5 border border-border">
              {envLayers.map((env) => (
                <button
                  key={env}
                  onClick={() => setSelectedEnv(env)}
                  className={cn(
                    "px-4 py-1.5 rounded-md text-sm font-medium transition-all",
                    selectedEnv === env
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {env}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button className="p-2 rounded-lg hover:bg-secondary/50 transition-colors text-muted-foreground hover:text-foreground">
                <GitCompare className="w-4 h-4" />
              </button>
              <button
                onClick={handleCopy}
                className="p-2 rounded-lg hover:bg-secondary/50 transition-colors text-muted-foreground hover:text-foreground"
              >
                {copied ? <Check className="w-4 h-4 text-teal-400" /> : <Copy className="w-4 h-4" />}
              </button>
              <button className="p-2 rounded-lg hover:bg-secondary/50 transition-colors text-muted-foreground hover:text-foreground">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Config content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="font-mono text-sm">
            {Object.entries(configData).map(([key, value]) => {
              const isObject = typeof value === "object" && value !== null && !Array.isArray(value)
              const isExpanded = expandedSections.includes(key)

              return (
                <div key={key} className="py-0.5">
                  {isObject ? (
                    <>
                      <button
                        onClick={() => toggleSection(key)}
                        className="flex items-center gap-1.5 text-foreground/70 hover:text-foreground transition-colors group"
                      >
                        <span className="w-4 h-4 flex items-center justify-center rounded bg-secondary/50 group-hover:bg-secondary">
                          {isExpanded ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                        </span>
                        <span className="font-medium">{key}</span>
                      </button>
                      {isExpanded && renderValue(value, key)}
                    </>
                  ) : (
                    <div className="flex items-center gap-2 ml-5">
                      <span className="text-foreground/60">{key}</span>
                      <span className="text-muted-foreground">=</span>
                      {renderValue(value)}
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
