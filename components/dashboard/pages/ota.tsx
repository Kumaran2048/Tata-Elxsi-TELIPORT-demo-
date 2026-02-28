'use client'

import React, { useState } from 'react'
import { Download, CheckCircle2, AlertCircle, Clock } from 'lucide-react'

export function OTAPage() {
  const [updates] = useState([
    {
      id: 1,
      version: '2.1.0',
      size: '245 MB',
      status: 'available',
      releaseDate: new Date(Date.now() - 86400000),
      changelog: ['Improved motor efficiency', 'Enhanced thermal management', 'Security patches'],
    },
    {
      id: 2,
      version: '2.0.5',
      size: '156 MB',
      status: 'installed',
      releaseDate: new Date(Date.now() - 604800000),
      changelog: ['Battery optimization', 'UI improvements', 'Bug fixes'],
    },
  ])

  const [scheduleDownload, setScheduleDownload] = useState(false)

  return (
    <div className="p-8 space-y-6">
      {/* Current Version */}
      <div className="glass-card p-6 border-primary/30 bg-primary/5">
        <h3 className="text-lg font-bold text-foreground mb-4">Current System Version</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold text-primary">v2.0.5</p>
            <p className="text-muted-foreground mt-1">SDV Firmware - Last updated 7 days ago</p>
          </div>
          <CheckCircle2 className="w-12 h-12 text-green-400" />
        </div>
      </div>

      {/* Available Updates */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-foreground mb-4">Available Updates</h3>

        <div className="space-y-4">
          {updates.map(update => (
            <div
              key={update.id}
              className={`p-4 rounded-lg border ${
                update.status === 'available'
                  ? 'bg-blue-500/10 border-blue-500/30'
                  : 'bg-green-500/10 border-green-500/30'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <p className="font-bold text-foreground text-lg">v{update.version}</p>
                    <span className="text-xs font-semibold uppercase px-2 py-1 rounded-full bg-slate-700 text-slate-300">
                      {update.size}
                    </span>
                    {update.status === 'available' && (
                      <span className="text-xs font-semibold uppercase px-2 py-1 rounded-full bg-blue-500/30 text-blue-400">
                        Available
                      </span>
                    )}
                    {update.status === 'installed' && (
                      <span className="text-xs font-semibold uppercase px-2 py-1 rounded-full bg-green-500/30 text-green-400">
                        Installed
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Released: {update.releaseDate.toLocaleDateString()}
                  </p>
                </div>

                {update.status === 'available' && (
                  <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold hover:shadow-lg transition-all flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {update.changelog.map((item, idx) => (
                  <div key={idx} className="text-sm text-muted-foreground">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mr-2"></span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Update Schedule */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-foreground">Update Schedule</h3>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={scheduleDownload}
              onChange={(e) => setScheduleDownload(e.target.checked)}
              className="w-4 h-4 rounded accent-primary"
            />
            <span className="text-sm text-muted-foreground">Enable auto-download</span>
          </label>
        </div>

        <div className="p-4 bg-slate-800/30 rounded-lg border border-slate-700">
          <p className="text-sm text-foreground mb-3">
            Choose when to download and install updates:
          </p>
          <div className="space-y-2">
            <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700/30 cursor-pointer">
              <input type="radio" name="schedule" defaultChecked className="w-4 h-4 accent-primary" />
              <span className="text-sm text-foreground">Immediately</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700/30 cursor-pointer">
              <input type="radio" name="schedule" className="w-4 h-4 accent-primary" />
              <span className="text-sm text-foreground">During off-peak hours (11 PM - 6 AM)</span>
            </label>
            <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700/30 cursor-pointer">
              <input type="radio" name="schedule" className="w-4 h-4 accent-primary" />
              <span className="text-sm text-foreground">Ask before installing</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}
