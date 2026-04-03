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
} from "lucide-react"
import { cn } from "@/lib/utils"

// Variation 1: Horizontal branch tabs + inline env toggle
// Clean single-panel layout with branch/env as top-level navigation

const branches = [
  { name: "main", envs: 3, lastPushed: "2h ago", isProduction: true },
  { name: "feat/auth", envs: 2, lastPushed: "16m ago", isProduction: false },
  { name: "fix/api-routes", envs: 1, lastPushed: "1d ago", isProduction: false },
]

const envLayers = ["base", "preview", "production"]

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
  const [selectedBranch, setSelectedBranch] = useState("feat/auth")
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
            <div className="flex items-center gap-1 bg-secondary/50 rounded-lg p-1">
              {branches.map((branch) => (
                <button
                  key={branch.name}
                  onClick={() => setSelectedBranch(branch.name)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-all",
                    selectedBranch === branch.name
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>{branch.name}</span>
                  {branch.isProduction && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-medium">
                      PROD
                    </span>
                  )}
                </button>
              ))}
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
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>Last pushed {branches.find((b) => b.name === selectedBranch)?.lastPushed}</span>
            </div>
            <span className="text-border">|</span>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Layers className="w-4 h-4" />
              <span>{branches.find((b) => b.name === selectedBranch)?.envs} environments</span>
            </div>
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
