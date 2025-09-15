"use client"

import { useState } from "react"
import { Calendar, BarChart3, Plus, List, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SidebarProps {
  currentView: string
  onViewChange: (view: string) => void
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const menuItems = [
    { id: "events", label: "Fila de Eventos", icon: List },
    { id: "calendar", label: "Agenda Semanal", icon: Calendar },
    { id: "reports", label: "Relatórios", icon: BarChart3 },
  ]

  return (
    <div
      className={cn(
        "bg-card border-r border-border h-screen flex flex-col transition-all duration-300",
        isCollapsed ? "w-16" : "w-64",
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        {!isCollapsed && <img src="/logo_crm.png" alt="CREvents by BeFre" className="h-20 w-auto object-contain" />}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-muted-foreground hover:text-foreground"
        >
          {isCollapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <Button
              key={item.id}
              variant={currentView === item.id ? "default" : "ghost"}
              className={cn("w-full justify-start gap-3 h-12", isCollapsed && "px-3")}
              onClick={() => onViewChange(item.id)}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && <span>{item.label}</span>}
            </Button>
          )
        })}
      </nav>

      {/* New Event Button */}
      <div className="p-4 border-t border-border">
        <Button
          className={cn("w-full gap-2 bg-blue-600 hover:bg-blue-700", isCollapsed && "px-3")}
          onClick={() => onViewChange("new-event")}
        >
          <Plus className="h-4 w-4 flex-shrink-0" />
          {!isCollapsed && "Novo Evento"}
        </Button>
      </div>
    </div>
  )
}
