"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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

  // Deep merge helper for computing resolved config
  const deepMerge = (base: Record<string, unknown>, ...layers: Record<string, unknown>[]): Record<string, unknown> => {
    const result = { ...base }
    for (const layer of layers) {
      for (const key of Object.keys(layer)) {
        if (
          typeof result[key] === "object" && result[key] !== null && !Array.isArray(result[key]) &&
          typeof layer[key] === "object" && layer[key] !== null && !Array.isArray(layer[key])
        ) {
          result[key] = deepMerge(result[key] as Record<string, unknown>, layer[key] as Record<string, unknown>)
        } else {
          result[key] = layer[key]
        }
      }
    }
    return result
  }

  // Get fully resolved config for a file (with inheritance)
  const getResolvedConfig = (file: string, data: Record<string, Record<string, object>>) => {
    if (file === "base.json") return data["base.json"]
    if (file === "preview.json") return deepMerge(data["base.json"] as Record<string, unknown>, data["preview.json"] as Record<string, unknown>)
    return deepMerge(
      data["base.json"] as Record<string, unknown>, 
      data["preview.json"] as Record<string, unknown>, 
      data["production.json"] as Record<string, unknown>
    )
  }

  // Diff: compare branch (base) vs current branch (what we changed to)
  // Shows: "main value → current branch value"
  const diffResults = diffMode && compareBranch 
    ? computeDiff(
        getResolvedConfig(selectedFile, compareConfigData as Record<string, Record<string, object>>), 
        getResolvedConfig(selectedFile, configData as Record<string, Record<string, object>>)
      )
    : []

  const startDiff = (branch: string) => {
    setCompareBranch(branch)
    setDiffMode(true)
  }

  const exitDiff = () => {
    setDiffMode(false)
    setCompareBranch(null)
  }

  // Deep merge config with layer overrides, tracking source
  type ConfigEntry = {
    key: string
    value: unknown
    source: "base" | "preview" | "production" | "override"
    sourceFile?: string
    children?: ConfigEntry[]
  }

  // Merge multiple layers with source tracking
  // Chain: base.json -> preview.json -> production.json
  const mergeLayersWithSource = (
    layers: Array<{ data: Record<string, unknown>; name: string }>,
    currentLayer: string
  ): ConfigEntry[] => {
    const result: ConfigEntry[] = []
    
    // Collect all keys from all layers
    const allKeys = new Set<string>()
    layers.forEach(l => Object.keys(l.data).forEach(k => allKeys.add(k)))

    allKeys.forEach((key) => {
      // Find which layer this key comes from (last one wins)
      let sourceLayer: { data: Record<string, unknown>; name: string } | null = null
      let value: unknown = undefined
      
      for (const layer of layers) {
        if (key in layer.data) {
          sourceLayer = layer
          value = layer.data[key]
        }
      }

      if (!sourceLayer) return

      const sourceName = sourceLayer.name === "base.json" ? "base" 
        : sourceLayer.name === "preview.json" ? "preview" 
        : "production"

      if (typeof value === "object" && value !== null && !Array.isArray(value)) {
        // Recursively merge object values from all layers
        const childLayers = layers
          .filter(l => key in l.data && typeof l.data[key] === "object" && l.data[key] !== null)
          .map(l => ({ data: l.data[key] as Record<string, unknown>, name: l.name }))
        
        result.push({
          key,
          value,
          source: sourceName as "base" | "preview" | "production",
          sourceFile: sourceLayer.name,
          children: mergeLayersWithSource(childLayers, currentLayer),
        })
      } else {
        // Check if this is an override (value exists in earlier layer with different value)
        let isOverride = false
        for (let i = 0; i < layers.indexOf(sourceLayer); i++) {
          if (key in layers[i].data && JSON.stringify(layers[i].data[key]) !== JSON.stringify(value)) {
            isOverride = true
            break
          }
        }

        result.push({
          key,
          value,
          source: isOverride ? "override" : (sourceName as "base" | "preview" | "production"),
          sourceFile: sourceLayer.name,
        })
      }
    })

    return result
  }

  // Build the layer chain based on selected file
  const getLayerChain = (file: string): Array<{ data: Record<string, unknown>; name: string }> => {
    const base = { data: configData["base.json"] as Record<string, unknown>, name: "base.json" }
    const preview = { data: configData["preview.json"] as Record<string, unknown>, name: "preview.json" }
    const production = { data: configData["production.json"] as Record<string, unknown>, name: "production.json" }

    if (file === "preview.json") return [base, preview]
    if (file === "production.json") return [base, preview, production]
    return [base]
  }

  const mergedConfig =
    selectedFile !== "base.json"
      ? mergeLayersWithSource(getLayerChain(selectedFile), selectedFile)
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
            <motion.div
              animate={{ rotate: isExpanded ? 90 : 0 }}
              transition={{ duration: 0.15 }}
            >
              <ChevronRight className="w-3 h-3" />
            </motion.div>
            <span className="text-foreground/60">{`{${entries.length}}`}</span>
          </button>
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-1"
                style={{ overflow: "hidden" }}
              >
                {entries.map(([k, v]) => (
                  <div key={k} className="flex" style={{ paddingLeft: `${indent + 16}px` }}>
                    <span className="text-foreground/80">{k}:</span>
                    <span className="ml-2">{renderValue(v, `${path}.${k}`, indent + 16)}</span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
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
      preview: "text-foreground",
      production: "text-foreground",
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
          <div className="group flex items-center gap-2 py-0.5" style={{ paddingLeft: `${indent}px` }}>
            <button
              onClick={() => toggleExpand(path)}
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <motion.div
                animate={{ rotate: isExpanded ? 90 : 0 }}
                transition={{ duration: 0.15 }}
              >
                <ChevronRight className="w-3 h-3" />
              </motion.div>
            </button>
            <span className={sourceStyles[source]}>{key}:</span>
            <span className="text-foreground/60">{`{${children.length}}`}</span>
            {(source === "base" || source === "preview") && showInherited && entry.sourceFile !== selectedFile && (
              <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs text-muted-foreground ml-1">
                from {entry.sourceFile?.replace(".json", "")}
              </span>
            )}
          </div>
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                key={`${path}-children`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                style={{ overflow: "hidden" }}
              >
                {children.map((child) => (
                  <div key={`${path}.${child.key}`}>
                    {renderMergedValue(child, `${path}.${child.key}`, indent + 16)}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )
    }

    // Check if this value has changed in diff mode
    const isInherited = entry.sourceFile !== selectedFile
    const diffInfo = diffMode ? diffResults.find(d => d.path === path) : null
    const formatBadgeVal = (v: unknown) => typeof v === "string" ? `"${v}"` : String(v)

    // Hide inherited values if toggle is off (but always show sections) - only when not diffing
    const shouldHide = isInherited && !showInherited && !diffMode

    if (shouldHide) return null

    return (
      <motion.div
            key={path}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.15 }}
            className={cn(
              "group flex items-center gap-2 py-0.5 rounded-sm",
              !diffMode && isInherited && "hover:bg-secondary/30 -mx-6 px-6"
            )}
            style={{ paddingLeft: `${indent}px`, overflow: "hidden" }}
          >
            <span className="w-3" /> {/* spacer to align with expand buttons */}
            <span className="text-foreground/80">{key}:</span>
            
            <AnimatePresence mode="wait">
              {diffInfo?.type === "changed" ? (
                <motion.span
                  key="changed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-muted-foreground line-through">{formatSimpleValue(diffInfo.sourceValue)}</span>
                  <span className="text-muted-foreground">→</span>
                  <span className="font-medium px-1 rounded bg-amber-500/15 text-amber-400">{formatBadgeVal(diffInfo.targetValue)}</span>
                </motion.span>
              ) : diffInfo?.type === "added" ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <span>{formatSimpleValue(value)}</span>
                  <span className="font-medium px-1 rounded bg-emerald-500/15 text-emerald-400">new</span>
                </motion.span>
              ) : diffInfo?.type === "removed" ? (
                <motion.span
                  key="removed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-muted-foreground line-through">{formatSimpleValue(value)}</span>
                  <span className="font-medium px-1 rounded bg-red-500/15 text-red-400">removed</span>
                </motion.span>
              ) : (
                <motion.span
                  key="normal"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <span className="ml-1">{formatSimpleValue(value)}</span>
                  {!diffMode && isInherited && (
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1 text-xs text-muted-foreground ml-1">
                      <ArrowUpFromLine className="w-3 h-3" />
                      {entry.sourceFile?.replace(".json", "")}
                    </span>
                  )}
                </motion.span>
              )}
            </AnimatePresence>
      </motion.div>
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
            {/* Compare action bar - fixed height */}
            <div className="h-9 mb-4 flex items-center gap-2 text-sm overflow-hidden">
              <AnimatePresence mode="wait">
              {!diffMode ? (
                <motion.div
                  key="compare-btn"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="relative"
                >
                  <button
                    onClick={() => setCompareBranchDropdownOpen(!compareBranchDropdownOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 text-muted-foreground hover:text-foreground bg-secondary/50 hover:bg-secondary rounded-lg transition-colors"
                  >
                    <GitCompare className="w-4 h-4" />
                    <span>Compare</span>
                    <ChevronDown className="w-3 h-3" />
                  </button>

                  {compareBranchDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setCompareBranchDropdownOpen(false)} />
                      <div className="absolute top-full left-0 mt-1 w-72 bg-card border border-border rounded-lg shadow-xl z-20 overflow-hidden">
                        <div className="px-3 py-2 border-b border-border">
                          <div className="text-xs text-muted-foreground">Compare against</div>
                        </div>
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
                                className="w-full text-left px-3 py-2 flex items-center justify-between hover:bg-secondary/50 transition-colors"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <Icon className={cn("w-3.5 h-3.5 shrink-0", config?.color)} />
                                  <span className="text-sm truncate">{branch.name}</span>
                                </div>
                                <span className="text-xs text-muted-foreground shrink-0 ml-2">{branch.lastPushed}</span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="diff-mode"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-muted-foreground">Comparing</span>
                  <span className="font-medium">{selectedBranch}</span>
                  <GitCompare className="w-3.5 h-3.5 text-muted-foreground" />
                  <div className="relative">
                    <button
                      onClick={() => setCompareBranchDropdownOpen(!compareBranchDropdownOpen)}
                      className="flex items-center gap-1.5 px-2 py-1 bg-secondary/50 hover:bg-secondary rounded transition-colors"
                    >
                      {targetBranch && (
                        <TargetBranchIcon className={cn("w-3.5 h-3.5", targetConfig?.color)} />
                      )}
                      <span className="font-medium">{compareBranch}</span>
                      <ChevronDown className="w-3 h-3 text-muted-foreground" />
                    </button>

                    {compareBranchDropdownOpen && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setCompareBranchDropdownOpen(false)} />
                        <div className="absolute top-full left-0 mt-1 w-72 bg-card border border-border rounded-lg shadow-xl z-20 overflow-hidden">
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
                                    <Icon className={cn("w-3.5 h-3.5 shrink-0", config?.color)} />
                                    <span className="text-sm truncate">{branch.name}</span>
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
                  <button
                    onClick={exitDiff}
                    className="p-1 text-muted-foreground hover:text-foreground rounded transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
              </AnimatePresence>
            </div>

            {/* File header - fixed height */}
            <div className="h-10 flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileJson className="w-5 h-5 text-accent" />
                <h2 className="text-lg font-medium">{selectedFile}</h2>
              </div>
              <div className="flex items-center gap-3">
                <AnimatePresence>
                  {selectedFile !== "base.json" && !diffMode && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.15 }}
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
                    </motion.button>
                  )}
                </AnimatePresence>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground bg-secondary/50 hover:bg-secondary rounded-lg transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            {/* Legend - fixed height, always present */}
            <div className="h-8 flex items-center gap-2 mb-4 pb-4 border-b border-border text-xs text-muted-foreground overflow-hidden">
              <AnimatePresence mode="wait">
                {diffMode ? (
                  <motion.div
                    key="diff-legend"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2"
                  >
                    <span>Diff:</span>
                    <span className="font-medium px-1 rounded bg-emerald-500/15 text-emerald-400">new</span>
                    <span className="font-medium px-1 rounded bg-red-500/15 text-red-400">removed</span>
                    <span className="text-muted-foreground line-through">old</span>
                    <span>→</span>
                    <span className="font-medium px-1 rounded bg-amber-500/15 text-amber-400">changed</span>
                  </motion.div>
                ) : selectedFile !== "base.json" ? (
                  <motion.div
                    key="inherit-legend"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2"
                  >
                    <ArrowUpFromLine className="w-3 h-3" />
                    <span>Hover to see inherited values from:</span>
                    <span className="font-mono">
                      base{selectedFile === "production.json" && " → preview"}
                    </span>
                  </motion.div>
                ) : (
                  <motion.span
                    key="base-legend"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    Base configuration layer
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {selectedFile !== "base.json" && mergedConfig ? (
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
