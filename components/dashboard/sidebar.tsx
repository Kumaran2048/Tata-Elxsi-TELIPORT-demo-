'use client'

import React from 'react'
import { Activity, Code2, CheckCircle, Settings, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarProps {
  currentPage: 'overview' | 'codegen' | 'compliance' | 'ota'
  onPageChange: (page: 'overview' | 'codegen' | 'compliance' | 'ota') => void
}

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'codegen', label: 'Code-Gen', icon: Code2 },
    { id: 'compliance', label: 'Compliance', icon: CheckCircle },
    { id: 'ota', label: 'OTA Settings', icon: Settings },
  ] as const

  return (
    <div className="w-64 glass-card border-r flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-sidebar-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
          <Zap className="w-6 h-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-bold text-lg text-foreground">SDV-GenFlow</h1>
          <p className="text-xs text-muted-foreground">v1.0.0</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                isActive
                  ? 'bg-gradient-to-r from-primary/20 to-secondary/20 text-primary border border-primary/50 neon-glow'
                  : 'text-muted-foreground hover:text-foreground hover:bg-slate-800/50'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="text-xs text-muted-foreground">
          <p>Connected Vehicle</p>
          <p className="font-mono text-primary mt-1">VEHICLE_001</p>
        </div>
      </div>
    </div>
  )
}
