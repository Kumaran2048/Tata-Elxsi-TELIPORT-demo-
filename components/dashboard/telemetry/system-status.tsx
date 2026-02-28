'use client'

import React from 'react'
import { CheckCircle2, Radio } from 'lucide-react'

export function SystemStatus() {
  const systems = [
    { name: 'Battery Management', status: 'online' },
    { name: 'Motor Controller', status: 'online' },
    { name: 'Telemetry Link', status: 'online' },
    { name: 'AI Validator', status: 'online' },
    { name: 'Compliance Engine', status: 'online' },
  ]

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">System Status</h3>

      <div className="space-y-3">
        {systems.map((system, index) => (
          <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-slate-800/30">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-green-400 animate-pulse" />
              <span className="text-sm text-foreground">{system.name}</span>
            </div>
            <span className="text-xs font-semibold text-green-400 uppercase tracking-wide">
              {system.status}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/30">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <p className="font-semibold text-foreground text-sm">Ready for Operations</p>
            <p className="text-xs text-muted-foreground mt-1">All subsystems operational and synced</p>
          </div>
        </div>
      </div>
    </div>
  )
}
