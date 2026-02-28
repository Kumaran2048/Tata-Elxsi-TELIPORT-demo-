'use client'

import React from 'react'
import { AlertCircle, Zap } from 'lucide-react'

interface TelemetryData {
  battery_soc: number
  motor_temp: number
  tyre_pressure_fl: number
  tyre_pressure_fr: number
  tyre_pressure_rl: number
  tyre_pressure_rr: number
}

interface AlertsCardProps {
  telemetryData: TelemetryData
}

export function AlertsCard({ telemetryData }: AlertsCardProps) {
  const alerts = [
    {
      id: 1,
      title: 'Battery Low',
      description: `Current SoC: ${telemetryData.battery_soc.toFixed(1)}%`,
      severity: telemetryData.battery_soc < 30 ? 'critical' : 'none',
      icon: Zap,
    },
    {
      id: 2,
      title: 'Motor Temperature',
      description: `Current: ${telemetryData.motor_temp.toFixed(1)}°C`,
      severity: telemetryData.motor_temp > 55 ? 'warning' : 'none',
      icon: AlertCircle,
    },
  ]

  const activeAlerts = alerts.filter(a => a.severity !== 'none')

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertCircle className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-bold text-foreground">Predictive Alerts</h3>
      </div>

      {activeAlerts.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-3">
            <Zap className="w-6 h-6 text-green-400" />
          </div>
          <p className="text-foreground font-semibold">All Systems Nominal</p>
          <p className="text-sm text-muted-foreground mt-1">No active alerts</p>
        </div>
      ) : (
        <div className="space-y-3">
          {activeAlerts.map((alert) => {
            const Icon = alert.icon
            return (
              <div
                key={alert.id}
                className={`p-4 rounded-lg border ${
                  alert.severity === 'critical'
                    ? 'bg-red-500/10 border-red-500/30'
                    : 'bg-yellow-500/10 border-yellow-500/30'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Icon
                    className={`w-5 h-5 mt-0.5 ${
                      alert.severity === 'critical' ? 'text-red-400' : 'text-yellow-400'
                    }`}
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{alert.title}</p>
                    <p className="text-sm text-muted-foreground">{alert.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
