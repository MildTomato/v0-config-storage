"use client"

import { Search, Bell, ChevronDown, Plug } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function TopNav() {
  return (
    <header className="h-14 border-b border-border bg-background px-4 flex items-center justify-between">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-amber-500 to-orange-600" />
          <span className="text-muted-foreground">MildTomato&apos;s Org</span>
          <span className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-secondary text-muted-foreground">
            PRO
          </span>
        </div>
        <span className="text-muted-foreground">/</span>
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded bg-muted flex items-center justify-center">
            <span className="text-[10px]">⚡</span>
          </div>
          <span className="text-foreground">todo-app</span>
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
        </div>
        <span className="text-muted-foreground">/</span>
        <div className="flex items-center gap-1.5">
          <span className="text-foreground">main</span>
          <span className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-accent/20 text-accent">
            PRODUCTION
          </span>
        </div>
        <Button variant="outline" size="sm" className="ml-4 gap-2 h-8 text-xs">
          <Plug className="w-3.5 h-3.5" />
          Connect
        </Button>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" className="text-muted-foreground text-xs">
          Feedback
        </Button>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="w-48 h-8 pl-9 text-xs bg-secondary border-none"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
            ⌘K
          </kbd>
        </div>
        <Button variant="ghost" size="icon" className="w-8 h-8 relative">
          <Bell className="w-4 h-4 text-muted-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent" />
        </Button>
        <Avatar className="w-8 h-8">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>MT</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
