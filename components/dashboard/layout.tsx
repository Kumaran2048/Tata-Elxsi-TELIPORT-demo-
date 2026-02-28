'use client'

import React from 'react'
import { Sidebar } from './sidebar'
import { Header } from './header'

interface DashboardLayoutProps {
  children: React.ReactNode
  currentPage: 'overview' | 'codegen' | 'compliance' | 'ota'
  onPageChange: (page: 'overview' | 'codegen' | 'compliance' | 'ota') => void
}

export function DashboardLayout({ children, currentPage, onPageChange }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar currentPage={currentPage} onPageChange={onPageChange} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header currentPage={currentPage} />
        <main className="flex-1 overflow-auto bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          {children}
        </main>
      </div>
    </div>
  )
}
