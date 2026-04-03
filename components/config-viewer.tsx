"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { 
  ChevronDown, 
  ChevronRight, 
  Copy, 
  Check, 
  GitBranch,
  Clock,
  GitCompare
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface ConfigSection {
  key: string
  value: string | number | boolean | ConfigSection[] | Record<string, unknown>
  type: "string" | "number" | "boolean" | "object" | "array"
}

interface ConfigViewerProps {
  branchName: string
  envLayer: string
  lastPushed: string
}

const configData: ConfigSection[] = [
  { key: "project_id", value: "plgwxrdtjycuupfwqqfr", type: "string" },
  { key: "production_branch", value: "main", type: "string" },
  { key: "workflow_profile", value: "branching-remote", type: "string" },
  { key: "$schema", value: "../../supabase-vscode-extension/packages/config", type: "string" },
  { key: "schema_management", value: "declarative", type: "string" },
  { key: "config_source", value: "code", type: "string" },
]

const nestedConfig = {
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

function ConfigValue({ value, type }: { value: unknown; type: string }) {
  const getValueColor = () => {
    switch (type) {
      case "string":
        return "text-emerald-400"
      case "number":
        return "text-amber-400"
      case "boolean":
        return "text-sky-400"
      default:
        return "text-foreground"
    }
  }

  if (type === "string") {
    return <span className={getValueColor()}>&quot;{String(value)}&quot;</span>
  }
  if (type === "boolean") {
    return <span className={getValueColor()}>{String(value)}</span>
  }
  if (type === "number") {
    return <span className={getValueColor()}>{String(value)}</span>
  }
  return <span>{String(value)}</span>
}

function NestedObject({ 
  data, 
  depth = 0,
  path = ""
}: { 
  data: Record<string, unknown>
  depth?: number
  path?: string
}) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    api: true,
    auth: true,
    external: true,
    github: true,
  })

  const toggleExpand = (key: string) => {
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="space-y-0.5">
      {Object.entries(data).map(([key, value]) => {
        const isObject = typeof value === "object" && value !== null && !Array.isArray(value)
        const isArray = Array.isArray(value)
        const fullPath = path ? `${path}.${key}` : key
        const isExpanded = expanded[key] ?? false

        if (isObject) {
          return (
            <div key={fullPath}>
              <button
                onClick={() => toggleExpand(key)}
                className="flex items-center gap-1 hover:bg-secondary/50 rounded px-1 -ml-1 w-full text-left"
              >
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                )}
                <span className="text-foreground font-medium">{key}</span>
              </button>
              {isExpanded && (
                <div className="ml-4 pl-3 border-l border-border/50">
                  <NestedObject 
                    data={value as Record<string, unknown>} 
                    depth={depth + 1}
                    path={fullPath}
                  />
                </div>
              )}
            </div>
          )
        }

        if (isArray) {
          return (
            <div key={fullPath} className="flex items-start gap-2 py-0.5 pl-5">
              <span className="text-muted-foreground">{key}:</span>
              <span className="text-emerald-400">
                [{(value as unknown[]).map(v => `"${v}"`).join(", ")}]
              </span>
            </div>
          )
        }

        const valueType = typeof value as "string" | "number" | "boolean"

        return (
          <div key={fullPath} className="flex items-start gap-2 py-0.5 pl-5">
            <span className="text-muted-foreground">{key}:</span>
            <ConfigValue value={value} type={valueType} />
          </div>
        )
      })}
    </div>
  )
}

export function ConfigViewer({ branchName, envLayer, lastPushed }: ConfigViewerProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify({ ...configData, ...nestedConfig }, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-accent" />
            <span className="font-semibold text-foreground">{branchName}</span>
            <span className="text-muted-foreground">/</span>
            <span className="text-accent font-medium">{envLayer}</span>
          </div>
          <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span>Last pushed {lastPushed}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2 text-xs h-8">
            <GitCompare className="w-3.5 h-3.5" />
            Diff vs branch
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8"
            onClick={handleCopy}
          >
            {copied ? (
              <Check className="w-4 h-4 text-accent" />
            ) : (
              <Copy className="w-4 h-4 text-muted-foreground" />
            )}
          </Button>
        </div>
      </div>

      {/* Config Content */}
      <div className="flex-1 overflow-auto mt-4">
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center gap-2 pb-3 border-b border-border mb-3">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Config
            </span>
          </div>
          <div className="font-mono text-sm space-y-1">
            {/* Top-level config */}
            {configData.map((item) => (
              <div key={item.key} className="flex items-start gap-2 py-0.5 pl-5">
                <span className="text-muted-foreground">{item.key}:</span>
                <ConfigValue value={item.value} type={item.type} />
              </div>
            ))}
            
            {/* Nested config */}
            <NestedObject data={nestedConfig} />
          </div>
        </div>
      </div>
    </div>
  )
}
