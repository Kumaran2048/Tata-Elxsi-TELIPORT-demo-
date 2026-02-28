'use client'

import React, { useState } from 'react'
import { CheckCircle2, AlertTriangle, Calendar } from 'lucide-react'

export function CompliancePage() {
  const [reports] = useState([
    {
      id: 'CODE_001',
      timestamp: new Date(Date.now() - 3600000),
      status: 'safe',
      misra: true,
      aspice: true,
      hallucination: false,
      flaggedLines: [],
    },
    {
      id: 'CODE_002',
      timestamp: new Date(Date.now() - 7200000),
      status: 'warning',
      misra: true,
      aspice: false,
      hallucination: true,
      flaggedLines: [12, 15, 23],
    },
    {
      id: 'CODE_003',
      timestamp: new Date(Date.now() - 86400000),
      status: 'safe',
      misra: true,
      aspice: true,
      hallucination: false,
      flaggedLines: [],
    },
  ])

  return (
    <div className="p-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-6">
          <p className="text-muted-foreground text-sm mb-2">Total Audits</p>
          <p className="text-3xl font-bold text-foreground">{reports.length}</p>
        </div>
        <div className="glass-card p-6">
          <p className="text-muted-foreground text-sm mb-2">Compliant</p>
          <p className="text-3xl font-bold text-green-400">
            {reports.filter(r => r.status === 'safe').length}
          </p>
        </div>
        <div className="glass-card p-6">
          <p className="text-muted-foreground text-sm mb-2">Issues Found</p>
          <p className="text-3xl font-bold text-yellow-400">
            {reports.filter(r => r.status !== 'safe').length}
          </p>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-foreground mb-4">Audit History</h3>
        <div className="space-y-3">
          {reports.map(report => (
            <div
              key={report.id}
              className="p-4 rounded-lg bg-slate-800/30 border border-slate-700 hover:border-slate-600 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono font-bold text-primary">{report.id}</span>
                    {report.status === 'safe' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        COMPLIANT
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-xs font-semibold">
                        <AlertTriangle className="w-3 h-3" />
                        {report.hallucination ? 'AI HALLUCINATION' : 'WARNINGS'}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs">MISRA</p>
                      <p className={report.misra ? 'text-green-400 font-semibold' : 'text-red-400 font-semibold'}>
                        {report.misra ? '✓ Pass' : '✗ Fail'}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">ASPICE</p>
                      <p className={report.aspice ? 'text-green-400 font-semibold' : 'text-red-400 font-semibold'}>
                        {report.aspice ? '✓ Pass' : '✗ Fail'}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">HALLUCINATION</p>
                      <p className={!report.hallucination ? 'text-green-400 font-semibold' : 'text-red-400 font-semibold'}>
                        {!report.hallucination ? '✓ None' : '✗ Detected'}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">TIMESTAMP</p>
                      <p className="text-foreground font-semibold text-xs">
                        {report.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>

                  {report.flaggedLines.length > 0 && (
                    <div className="mt-3 p-2 bg-red-500/10 rounded-lg border border-red-500/20">
                      <p className="text-xs text-red-400">
                        Flagged lines: {report.flaggedLines.join(', ')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
