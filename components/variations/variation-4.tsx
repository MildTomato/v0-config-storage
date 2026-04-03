"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  GitBranch,
  ChevronRight,
  Copy,
  Check,
  Clock,
  GitCompare,
  Rocket,
  Bug,
  Zap,
  Tag,
  Code,
  GitMerge,
  FileJson,
  ChevronDown,
  Search,
  X,
  Plus,
  Minus,
  Equal,
  ArrowUpFromLine,
} from "lucide-react"

const branches = [
  { name: "main", lastPushed: "2h ago", type: "production" },
  { name: "develop", lastPushed: "45m ago", type: "staging" },
  { name: "feat/user-auth-oauth2", lastPushed: "16m ago", type: "feature" },
  { name: "feat/dashboard-redesign", lastPushed: "3h ago", type: "feature" },
  { name: "fix/api-rate-limiting", lastPushed: "1d ago", type: "bugfix" },
  { name: "hotfix/security-patch-2.1.1", lastPushed: "6h ago", type: "hotfix" },
  { name: "release/v2.2.0", lastPushed: "12h ago", type: "release" },
]

const branchTypeConfig: Record<string, { icon: typeof GitBranch; color: string }> = {
  production: { icon: Rocket, color: "text-emerald-400" },
  staging: { icon: GitMerge, color: "text-blue-400" },
  feature: { icon: Code, color: "text-violet-400" },
  bugfix: { icon: Bug, color: "text-orange-400" },
  hotfix: { icon: Zap, color: "text-red-400" },
  release: { icon: Tag, color: "text-cyan-400" },
}

const envFiles = [
  { name: "base.json", description: "Shared defaults" },
  { name: "preview.json", description: "Preview overrides" },
  { name: "production.json", description: "Production overrides" },
]

const configData: Record<string, object> = {
  "base.json": {
    project_id: "plgwxrdtjycuupfwqqfr",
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
    },
  },
  "preview.json": {
    auth: {
      site_url: "https://preview.myapp.com",
      enable_anonymous_sign_ins: true,
    },
    api: {
      max_rows: 500,
    },
  },
  "production.json": {
    production_branch: "main",
    auth: {
      site_url: "https://myapp.com",
      jwt_expiry: 7200,
      enable_anonymous_sign_ins: false,
      external: {
        github: {
          enabled: true,
          client_id: "Ov23liABC123DEF456GH",
        },
        google: {
          enabled: true,
          client_id: "123456789-abc.apps.googleusercontent.com",
        },
      },
    },
    api: {
      max_rows: 1000,
    },
  },
}

export default function Variation4() {
  const [selectedBranch, setSelectedBranch] = useState("feat/user-auth-oauth2")
  const [selectedFile, setSelectedFile] = useState("preview.json")
  const [copied, setCopied] = useState(false)
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(new Set(["api", "auth", "external"]))
  const [branchDropdownOpen, setBranchDropdownOpen] = useState(false)
  const [diffMode, setDiffMode] = useState(false)
  const [compareBranch, setCompareBranch] = useState<string | null>(null)
  const [compareBranchDropdownOpen, setCompareBranchDropdownOpen] = useState(false)
  const [showInherited, setShowInherited] = useState(true)

  const currentBranch = branches.find((b) => b.name === selectedBranch)
  const currentConfig = branchTypeConfig[currentBranch?.type || "feature"]
  const BranchIcon = currentConfig?.icon || GitBranch

  const targetBranch = compareBranch ? branches.find((b) => b.name === compareBranch) : null
  const targetConfig = targetBranch ? branchTypeConfig[targetBranch.type] : null
  const TargetBranchIcon = targetConfig?.icon || GitBranch

  // Mock different config data for comparison (in reality would come from different branches)
  const compareConfigData: Record<string, object> = {
    "base.json": {
      project_id: "plgwxrdtjycuupfwqqfr",
      workflow_profile: "branching-local", // changed
      schema_management: "declarative",
      config_source: "code",
      api: {
        schemas: ["public"], // removed graphql_public
        extra_search_path: ["public", "extensions"],
        max_rows: 50, // changed
      },
      auth: {
        site_url: "http://localhost:3000",
        jwt_expiry: 3600,
        enable_signup: true,
      },
    },
    "preview.json": {
      auth: {
        site_url: "https://staging.myapp.com", // changed
        enable_anonymous_sign_ins: false, // changed
      },
      api: {
        max_rows: 200, // changed
      },
      // new field
      debug: {
        enabled: true,
        log_level: "verbose",
      },
    },
    "production.json": {
      production_branch: "main",
      auth: {
        site_url: "https://myapp.com",
        jwt_expiry: 3600, // changed
        enable_anonymous_sign_ins: false,
        external: {
          github: {
            enabled: true,
            client_id: "Ov23liABC123DEF456GH",
          },
          // google removed
        },
      },
      api: {
        max_rows: 500, // changed
      },
    },
  }

  // Compute diff between two objects
  const computeDiff = (source: object, target: object, path = ""): Array<{
    path: string
    key: string
    type: "added" | "removed" | "changed" | "unchanged"
    sourceValue?: unknown
    targetValue?: unknown
    indent: number
  }> => {
    const results: Array<{
      path: string
      key: string
      type: "added" | "removed" | "changed" | "unchanged"
      sourceValue?: unknown
      targetValue?: unknown
      indent: number
    }> = []
    
    const allKeys = new Set([...Object.keys(source), ...Object.keys(target)])
    const indent = path.split(".").filter(Boolean).length
    
    allKeys.forEach((key) => {
      const sourceVal = (source as Record<string, unknown>)[key]
      const targetVal = (target as Record<string, unknown>)[key]
      const fullPath = path ? `${path}.${key}` : key
      
      if (sourceVal === undefined) {
        results.push({ path: fullPath, key, type: "added", targetValue: targetVal, indent })
      } else if (targetVal === undefined) {
        results.push({ path: fullPath, key, type: "removed", sourceValue: sourceVal, indent })
      } else if (typeof sourceVal === "object" && typeof targetVal === "object" && 
                 sourceVal !== null && targetVal !== null && 
                 !Array.isArray(sourceVal) && !Array.isArray(targetVal)) {
        results.push({ path: fullPath, key, type: "unchanged", indent })
        results.push(...computeDiff(sourceVal as object, targetVal as object, fullPath))
      } else if (JSON.stringify(sourceVal) !== JSON.stringify(targetVal)) {
        results.push({ path: fullPath, key, type: "changed", sourceValue: sourceVal, targetValue: targetVal, indent })
      } else {
        results.push({ path: fullPath, key, type: "unchanged", sourceValue: sourceVal, indent })
      }
    })
    
    return results
  }

  const diffResults = diffMode && compareBranch 
    ? computeDiff(configData[selectedFile], compareConfigData[selectedFile])
    : []

  const startDiff = (branch: string) => {
    setCompareBranch(branch)
    setDiffMode(true)
  }

  const exitDiff = () => {
    setDiffMode(false)
    setCompareBranch(null)
  }

  // Deep merge base config with layer overrides, tracking source
  type ConfigEntry = {
    key: string
    value: unknown
    source: "base" | "layer" | "override"
    children?: ConfigEntry[]
  }

  const mergeConfigWithSource = (
    base: Record<string, unknown>,
    layer: Record<string, unknown>,
    layerName: string
  ): ConfigEntry[] => {
    const result: ConfigEntry[] = []
    const allKeys = new Set([...Object.keys(base), ...Object.keys(layer)])

    allKeys.forEach((key) => {
      const baseVal = base[key]
      const layerVal = layer[key]

      if (layerVal === undefined) {
        // Only in base - inherited
        if (typeof baseVal === "object" && baseVal !== null && !Array.isArray(baseVal)) {
          result.push({
            key,
            value: baseVal,
            source: "base",
            children: mergeConfigWithSource(baseVal as Record<string, unknown>, {}, layerName),
          })
        } else {
          result.push({ key, value: baseVal, source: "base" })
        }
      } else if (baseVal === undefined) {
        // Only in layer - new in this layer
        if (typeof layerVal === "object" && layerVal !== null && !Array.isArray(layerVal)) {
          result.push({
            key,
            value: layerVal,
            source: "layer",
            children: mergeConfigWithSource({}, layerVal as Record<string, unknown>, layerName),
          })
        } else {
          result.push({ key, value: layerVal, source: "layer" })
        }
      } else {
        // Both exist
        if (
          typeof baseVal === "object" &&
          baseVal !== null &&
          !Array.isArray(baseVal) &&
          typeof layerVal === "object" &&
          layerVal !== null &&
          !Array.isArray(layerVal)
        ) {
          // Both are objects - recurse
          result.push({
            key,
            value: layerVal,
            source: "layer",
            children: mergeConfigWithSource(
              baseVal as Record<string, unknown>,
              layerVal as Record<string, unknown>,
              layerName
            ),
          })
        } else if (JSON.stringify(baseVal) !== JSON.stringify(layerVal)) {
          // Different values - override
          result.push({ key, value: layerVal, source: "override" })
        } else {
          // Same value - inherited
          result.push({ key, value: baseVal, source: "base" })
        }
      }
    })

    return result
  }

  const mergedConfig =
    selectedFile !== "base.json"
      ? mergeConfigWithSource(
          configData["base.json"] as Record<string, unknown>,
          configData[selectedFile] as Record<string, unknown>,
          selectedFile
        )
      : null

  const toggleExpand = (key: string) => {
    const newExpanded = new Set(expandedKeys)
    if (newExpanded.has(key)) {
      newExpanded.delete(key)
    } else {
      newExpanded.add(key)
    }
    setExpandedKeys(newExpanded)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(configData[selectedFile], null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const renderValue = (value: unknown, path: string, indent: number): React.ReactNode => {
    if (value === null) return <span className="text-orange-400">null</span>
    if (typeof value === "boolean") return <span className="text-sky-400">{value.toString()}</span>
    if (typeof value === "number") return <span className="text-amber-400">{value}</span>
    if (typeof value === "string") return <span className="text-emerald-400">&quot;{value}&quot;</span>
    if (Array.isArray(value)) {
      return (
        <span className="text-emerald-400">
          [{value.map((v, i) => (typeof v === "string" ? `"${v}"` : v)).join(", ")}]
        </span>
      )
    }
    if (typeof value === "object") {
      const entries = Object.entries(value)
      const isExpanded = expandedKeys.has(path)
      return (
        <div>
          <button
            onClick={() => toggleExpand(path)}
            className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronRight className={cn("w-3 h-3 transition-transform", isExpanded && "rotate-90")} />
            <span className="text-foreground/60">{`{${entries.length}}`}</span>
          </button>
          {isExpanded && (
            <div className="mt-1">
              {entries.map(([k, v]) => (
                <div key={k} className="flex" style={{ paddingLeft: `${indent + 16}px` }}>
                  <span className="text-foreground/80">{k}:</span>
                  <span className="ml-2">{renderValue(v, `${path}.${k}`, indent + 16)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )
    }
    return null
  }

  const renderMergedValue = (
    entry: ConfigEntry,
    path: string,
    indent: number
  ): React.ReactNode => {
    const { key, value, source, children } = entry
    const isExpanded = expandedKeys.has(path)

    const sourceStyles = {
      base: "text-muted-foreground",
      layer: "text-foreground",
      override: "text-foreground",
    }

    const formatSimpleValue = (val: unknown) => {
      if (val === null) return <span className="text-orange-400">null</span>
      if (typeof val === "boolean") return <span className="text-sky-400">{val.toString()}</span>
      if (typeof val === "number") return <span className="text-amber-400">{val}</span>
      if (typeof val === "string") return <span className="text-emerald-400">&quot;{val}&quot;</span>
      if (Array.isArray(val)) {
        return (
          <span className="text-emerald-400">
            [{val.map((v) => (typeof v === "string" ? `"${v}"` : v)).join(", ")}]
          </span>
        )
      }
      return null
    }

    if (children && children.length > 0) {
      return (
        <div key={path}>
          <div className="flex items-center gap-2 py-0.5" style={{ paddingLeft: `${indent}px` }}>
            <button
              onClick={() => toggleExpand(path)}
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <ChevronRight className={cn("w-3 h-3 transition-transform", isExpanded && "rotate-90")} />
            </button>
            <span className={sourceStyles[source]}>{key}:</span>
            <span className="text-foreground/60">{`{${children.length}}`}</span>
            {source === "base" && showInherited && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground ml-2">
                <ArrowUpFromLine className="w-3 h-3" />
                <span>base</span>
              </span>
            )}
          </div>
          {isExpanded && (
            <div>
              {children.map((child) => renderMergedValue(child, `${path}.${child.key}`, indent + 16))}
            </div>
          )}
        </div>
      )
    }

    // Hide inherited values if toggle is off (but always show sections)
    if (source === "base" && !showInherited) {
      return null
    }

    return (
      <div
        key={path}
        className={cn(
          "flex items-center gap-2 py-0.5",
          source === "override" && "bg-amber-500/5 -mx-6 px-6",
          source === "layer" && "bg-emerald-500/5 -mx-6 px-6"
        )}
        style={{ paddingLeft: `${indent}px` }}
      >
        <span className="w-3" /> {/* spacer to align with expand buttons */}
        <span className={sourceStyles[source]}>{key}:</span>
        <span className="ml-1">{formatSimpleValue(value)}</span>
        {source === "base" && (
          <span className="flex items-center gap-1 text-xs text-muted-foreground ml-2">
            <ArrowUpFromLine className="w-3 h-3" />
            <span>inherited</span>
          </span>
        )}
        {source === "override" && (
          <span className="flex items-center gap-1 text-xs text-amber-400 ml-2">
            <Equal className="w-3 h-3" />
            <span>override</span>
          </span>
        )}
        {source === "layer" && (
          <span className="flex items-center gap-1 text-xs text-emerald-400 ml-2">
            <Plus className="w-3 h-3" />
            <span>new</span>
          </span>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header with branch tabs */}
      <header className="border-b border-border">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold">Config Storage</h1>
            <span className="text-muted-foreground">/</span>
            
            {/* Branch selector dropdown */}
            <div className="relative">
              <button
                onClick={() => setBranchDropdownOpen(!branchDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 bg-secondary/50 hover:bg-secondary rounded-lg transition-colors"
              >
                <BranchIcon className={cn("w-4 h-4", currentConfig?.color)} />
                <span className="font-medium">{selectedBranch}</span>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>

              {branchDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setBranchDropdownOpen(false)} />
                  <div className="absolute top-full left-0 mt-2 w-80 bg-card border border-border rounded-xl shadow-2xl z-20 overflow-hidden">
                    <div className="p-2 border-b border-border">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <input
                          type="text"
                          placeholder="Search branches..."
                          className="w-full bg-secondary/50 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                        />
                      </div>
                    </div>
                    <div className="max-h-72 overflow-auto py-1">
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
                              "w-full text-left px-3 py-2 flex items-center justify-between hover:bg-secondary/50 transition-colors",
                              selectedBranch === branch.name && "bg-secondary/50"
                            )}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <Icon className={cn("w-4 h-4 shrink-0", config?.color)} />
                              <span className="truncate">{branch.name}</span>
                            </div>
                            <span className="text-xs text-muted-foreground shrink-0 ml-2">{branch.lastPushed}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>Pushed {currentBranch?.lastPushed}</span>
          </div>
        </div>
      </header>

      {/* Main content - two column */}
      <div className="flex h-[calc(100vh-73px)]">
        {/* Left: File list */}
        <aside className="w-64 border-r border-border p-4">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
            Environment Layers
          </div>
          <nav className="space-y-1">
            {envFiles.map((file) => (
              <button
                key={file.name}
                onClick={() => setSelectedFile(file.name)}
                className={cn(
                  "w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-center gap-3",
                  selectedFile === file.name
                    ? "bg-accent/10 text-foreground"
                    : "text-foreground/70 hover:bg-secondary/50 hover:text-foreground"
                )}
              >
                <FileJson className={cn(
                  "w-4 h-4",
                  selectedFile === file.name ? "text-accent" : "text-muted-foreground"
                )} />
                <div>
                  <div className="font-medium text-sm">{file.name}</div>
                  <div className="text-xs text-muted-foreground">{file.description}</div>
                </div>
              </button>
            ))}
          </nav>

          <div className="mt-8 pt-6 border-t border-border">
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
              Merged View
            </div>
            <button className="w-full text-left px-3 py-2.5 rounded-lg text-foreground/70 hover:bg-secondary/50 hover:text-foreground transition-colors flex items-center gap-3">
              <FileJson className="w-4 h-4 text-muted-foreground" />
              <div>
                <div className="font-medium text-sm">resolved.json</div>
                <div className="text-xs text-muted-foreground">All layers merged</div>
              </div>
            </button>
          </div>
        </aside>

        {/* Right: Config viewer */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {/* Compare banner - main action area */}
            {!diffMode ? (
              <div className="mb-6 p-4 rounded-xl bg-secondary/30 border border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                      <GitCompare className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <div className="font-medium">Compare with another branch</div>
                      <div className="text-sm text-muted-foreground">See config differences between branches</div>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <button
                      onClick={() => setCompareBranchDropdownOpen(!compareBranchDropdownOpen)}
                      className="flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-colors"
                    >
                      <span>Select branch to compare</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>

                    {compareBranchDropdownOpen && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setCompareBranchDropdownOpen(false)} />
                        <div className="absolute top-full right-0 mt-2 w-80 bg-card border border-border rounded-xl shadow-2xl z-20 overflow-hidden">
                          <div className="p-2 border-b border-border">
                            <div className="text-xs font-medium text-muted-foreground px-2 py-1">Compare against</div>
                          </div>
                          <div className="max-h-72 overflow-auto py-1">
                            {branches.filter(b => b.name !== selectedBranch).map((branch) => {
                              const config = branchTypeConfig[branch.type]
                              const Icon = config?.icon || GitBranch
                              return (
                                <button
                                  key={branch.name}
                                  onClick={() => {
                                    startDiff(branch.name)
                                    setCompareBranchDropdownOpen(false)
                                  }}
                                  className="w-full text-left px-3 py-2.5 flex items-center justify-between hover:bg-secondary/50 transition-colors"
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    <Icon className={cn("w-4 h-4 shrink-0", config?.color)} />
                                    <div className="min-w-0">
                                      <div className="font-medium truncate">{branch.name}</div>
                                      <div className="text-xs text-muted-foreground">{branch.type}</div>
                                    </div>
                                  </div>
                                  <span className="text-xs text-muted-foreground shrink-0 ml-2">{branch.lastPushed}</span>
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mb-6 p-4 rounded-xl bg-violet-500/10 border border-violet-500/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <BranchIcon className={cn("w-4 h-4", currentConfig?.color)} />
                      <span className="font-medium">{selectedBranch}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <GitCompare className="w-4 h-4" />
                    </div>
                    <div className="relative">
                      <button
                        onClick={() => setCompareBranchDropdownOpen(!compareBranchDropdownOpen)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-secondary/50 hover:bg-secondary rounded-lg transition-colors"
                      >
                        {targetBranch && (
                          <TargetBranchIcon className={cn("w-4 h-4", targetConfig?.color)} />
                        )}
                        <span className="font-medium">{compareBranch}</span>
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      </button>

                      {compareBranchDropdownOpen && (
                        <>
                          <div className="fixed inset-0 z-10" onClick={() => setCompareBranchDropdownOpen(false)} />
                          <div className="absolute top-full left-0 mt-2 w-72 bg-card border border-border rounded-xl shadow-2xl z-20 overflow-hidden">
                            <div className="max-h-64 overflow-auto py-1">
                              {branches.filter(b => b.name !== selectedBranch).map((branch) => {
                                const config = branchTypeConfig[branch.type]
                                const Icon = config?.icon || GitBranch
                                return (
                                  <button
                                    key={branch.name}
                                    onClick={() => {
                                      startDiff(branch.name)
                                      setCompareBranchDropdownOpen(false)
                                    }}
                                    className={cn(
                                      "w-full text-left px-3 py-2 flex items-center justify-between hover:bg-secondary/50 transition-colors",
                                      compareBranch === branch.name && "bg-secondary/50"
                                    )}
                                  >
                                    <div className="flex items-center gap-2 min-w-0">
                                      <Icon className={cn("w-4 h-4 shrink-0", config?.color)} />
                                      <span className="truncate">{branch.name}</span>
                                    </div>
                                    <span className="text-xs text-muted-foreground shrink-0 ml-2">{branch.lastPushed}</span>
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <button
                    onClick={exitDiff}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground bg-secondary/50 hover:bg-secondary rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                    <span>Exit compare</span>
                  </button>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileJson className="w-5 h-5 text-accent" />
                <h2 className="text-lg font-medium">{selectedFile}</h2>
              </div>
              <div className="flex items-center gap-3">
                {selectedFile !== "base.json" && !diffMode && (
                  <button
                    onClick={() => setShowInherited(!showInherited)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg transition-colors",
                      showInherited
                        ? "bg-accent/10 text-accent"
                        : "bg-secondary/50 text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <ArrowUpFromLine className="w-4 h-4" />
                    <span>Show inherited</span>
                  </button>
                )}
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground bg-secondary/50 hover:bg-secondary rounded-lg transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            {/* Legend for non-base files */}
            {selectedFile !== "base.json" && !diffMode && (
              <div className="flex items-center gap-6 mb-4 pb-4 border-b border-border text-xs">
                <div className="flex items-center gap-2">
                  <ArrowUpFromLine className="w-3 h-3 text-muted-foreground" />
                  <span className="text-muted-foreground">Inherited from base.json</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-muted-foreground">New in {selectedFile}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="text-muted-foreground">Overrides base value</span>
                </div>
              </div>
            )}

            {diffMode && compareBranch ? (
              <div className="font-mono text-sm">
                {/* Diff legend */}
                <div className="flex items-center gap-6 mb-4 pb-4 border-b border-border text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 flex items-center justify-center rounded bg-emerald-500/20">
                      <Plus className="w-3 h-3 text-emerald-400" />
                    </span>
                    <span className="text-muted-foreground">Added in {compareBranch}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 flex items-center justify-center rounded bg-red-500/20">
                      <Minus className="w-3 h-3 text-red-400" />
                    </span>
                    <span className="text-muted-foreground">Removed from {selectedBranch}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 flex items-center justify-center rounded bg-amber-500/20">
                      <Equal className="w-3 h-3 text-amber-400" />
                    </span>
                    <span className="text-muted-foreground">Modified</span>
                  </div>
                </div>

                {/* Diff lines */}
                <div className="space-y-0.5">
                  {diffResults.map((item, idx) => {
                    const indentPx = item.indent * 16
                    
                    if (item.type === "unchanged" && item.sourceValue === undefined) {
                      // Object header
                      return (
                        <div key={idx} style={{ paddingLeft: indentPx }} className="py-0.5 text-foreground/70">
                          {item.key}: {"{"}
                        </div>
                      )
                    }
                    
                    const formatValue = (val: unknown) => {
                      if (typeof val === "string") return `"${val}"`
                      if (typeof val === "object" && val !== null) return JSON.stringify(val)
                      return String(val)
                    }
                    
                    if (item.type === "added") {
                      return (
                        <div key={idx} style={{ paddingLeft: indentPx }} className="py-0.5 flex items-start gap-2 bg-emerald-500/5 -mx-6 px-6">
                          <Plus className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>
                            <span className="text-foreground/80">{item.key}:</span>
                            <span className="ml-2 text-emerald-400">{formatValue(item.targetValue)}</span>
                          </span>
                        </div>
                      )
                    }
                    
                    if (item.type === "removed") {
                      return (
                        <div key={idx} style={{ paddingLeft: indentPx }} className="py-0.5 flex items-start gap-2 bg-red-500/5 -mx-6 px-6">
                          <Minus className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          <span>
                            <span className="text-foreground/80">{item.key}:</span>
                            <span className="ml-2 text-red-400 line-through">{formatValue(item.sourceValue)}</span>
                          </span>
                        </div>
                      )
                    }
                    
                    if (item.type === "changed") {
                      return (
                        <div key={idx} style={{ paddingLeft: indentPx }} className="py-0.5 flex items-start gap-2 bg-amber-500/5 -mx-6 px-6">
                          <Equal className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <span>
                            <span className="text-foreground/80">{item.key}:</span>
                            <span className="ml-2 text-red-400 line-through">{formatValue(item.sourceValue)}</span>
                            <span className="mx-2 text-muted-foreground">→</span>
                            <span className="text-emerald-400">{formatValue(item.targetValue)}</span>
                          </span>
                        </div>
                      )
                    }
                    
                    // unchanged leaf value
                    return (
                      <div key={idx} style={{ paddingLeft: indentPx }} className="py-0.5 text-foreground/50">
                        {item.key}: {formatValue(item.sourceValue)}
                      </div>
                    )
                  })}
                </div>
              </div>
            ) : selectedFile !== "base.json" && mergedConfig ? (
              <div className="font-mono text-sm leading-relaxed">
                {mergedConfig.map((entry) => renderMergedValue(entry, entry.key, 0))}
              </div>
            ) : (
              <div className="font-mono text-sm leading-relaxed">
                {Object.entries(configData[selectedFile]).map(([key, value]) => (
                  <div key={key} className="py-0.5">
                    <span className="text-foreground/80">{key}:</span>
                    <span className="ml-2">{renderValue(value, key, 0)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
