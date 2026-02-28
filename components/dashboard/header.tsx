'use client'

import React from 'react'
import { Bell, Clock } from 'lucide-react'

interface HeaderProps {
  currentPage: 'overview' | 'codegen' | 'compliance' | 'ota'
}

const pageNames = {
  overview: 'Vehicle Overview',
  codegen: 'AI Code Generation',
  compliance: 'Compliance Auditing',
  ota: 'OTA Updates',
}

export function Header({ currentPage }: HeaderProps) {
  const pageName = pageNames[currentPage]

  return (
    <header className="border-b border-sidebar-border glass-card">
      <div className="px-8 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">{pageName}</h2>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
            <Clock className="w-4 h-4" />
            <span>Real-time monitoring active</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-muted-foreground hover:text-primary" />
          </button>
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm font-bold text-primary-foreground">
            EV
          </div>
        </div>
      </div>
    </header>
  )
}
