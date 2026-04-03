"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { TopNav } from "@/components/top-nav"
import { BranchList } from "@/components/branch-list"
import { EnvLayers } from "@/components/env-layers"
import { ConfigViewer } from "@/components/config-viewer"

const branches = [
  {
    id: "feat-auth",
    name: "feat/auth",
    envCount: 2,
    lastPushed: "03/04/2026, 16:10:35",
  },
  {
    id: "main",
    name: "main",
    envCount: 3,
    lastPushed: "03/04/2026, 14:22:10",
  },
  {
    id: "feat-dashboard",
    name: "feat/dashboard",
    envCount: 1,
    lastPushed: "03/03/2026, 09:45:22",
  },
  {
    id: "fix-login",
    name: "fix/login-redirect",
    envCount: 2,
    lastPushed: "03/02/2026, 18:30:15",
  },
]

const envLayers = [
  { id: "base", name: "base", type: "base" as const },
  { id: "preview", name: "preview", type: "preview" as const },
]

export default function ConfigStoragePage() {
  const [selectedBranch, setSelectedBranch] = useState("feat-auth")
  const [selectedLayer, setSelectedLayer] = useState("preview")

  const currentBranch = branches.find((b) => b.id === selectedBranch)
  const currentLayer = envLayers.find((l) => l.id === selectedLayer)

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNav />
        <main className="flex-1 p-6 overflow-hidden">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-foreground">Config Storage</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Browse config snapshots per branch — pushed by{" "}
              <span className="text-foreground font-medium">supa_push</span>
            </p>
          </div>

          <div className="grid grid-cols-12 gap-6 h-[calc(100%-80px)]">
            {/* Git Branches Column */}
            <div className="col-span-3 flex flex-col min-h-0">
              <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 px-1">
                Git Branches
              </h2>
              <div className="flex-1 overflow-y-auto pr-2 -mr-2">
                <BranchList
                  branches={branches}
                  selectedBranch={selectedBranch}
                  onSelectBranch={setSelectedBranch}
                />
              </div>
            </div>

            {/* Env Layers Column */}
            <div className="col-span-2 flex flex-col min-h-0">
              <h2 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 px-1">
                Env Layers
              </h2>
              <div className="flex-1">
                <EnvLayers
                  layers={envLayers}
                  selectedLayer={selectedLayer}
                  onSelectLayer={setSelectedLayer}
                />
              </div>
            </div>

            {/* Config Viewer Column */}
            <div className="col-span-7 flex flex-col min-h-0 bg-card rounded-xl border border-border p-5">
              <ConfigViewer
                branchName={currentBranch?.name || ""}
                envLayer={currentLayer?.name || ""}
                lastPushed={currentBranch?.lastPushed || ""}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
