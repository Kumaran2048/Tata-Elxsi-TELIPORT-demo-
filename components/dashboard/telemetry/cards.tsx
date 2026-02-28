'use client'

import React from 'react'
import { Battery, Thermometer, Gauge } from 'lucide-react'

interface TelemetryData {
  battery_soc: number
  motor_temp: number
  tyre_pressure_fl: number
  tyre_pressure_fr: number
  tyre_pressure_rl: number
  tyre_pressure_rr: number
}

interface TelemetryCardsProps {
  telemetryData: TelemetryData
}

export function TelemetryCards({ telemetryData }: TelemetryCardsProps) {
  const cards = [
    {
      label: 'Battery SoC',
      value: telemetryData.battery_soc.toFixed(1),
      unit: '%',
      icon: Battery,
      color: 'from-blue-500 to-cyan-400',
      status: telemetryData.battery_soc > 20 ? 'healthy' : 'warning',
    },
    {
      label: 'Motor Temp',
      value: telemetryData.motor_temp.toFixed(1),
      unit: '°C',
      icon: Thermometer,
      color: 'from-orange-500 to-red-400',
      status: telemetryData.motor_temp < 60 ? 'healthy' : 'warning',
    },
    {
      label: 'Avg Tyre Pressure',
      value: (
        (telemetryData.tyre_pressure_fl +
          telemetryData.tyre_pressure_fr +
          telemetryData.tyre_pressure_rl +
          telemetryData.tyre_pressure_rr) /
        4
      ).toFixed(1),
      unit: 'psi',
      icon: Gauge,
      color: 'from-green-500 to-emerald-400',
      status: 'healthy',
    },
    {
      label: 'System Health',
      value: '98',
      unit: '%',
      icon: Battery,
      color: 'from-purple-500 to-pink-400',
      status: 'healthy',
    },
  ]

  return (
    <>
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <div key={index} className="glass-card p-6 group">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{card.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-foreground">{card.value}</span>
                  <span className="text-sm text-muted-foreground">{card.unit}</span>
                </div>
              </div>
              <div className={`p-3 rounded-lg bg-gradient-to-br ${card.color} bg-opacity-20`}>
                <Icon className="w-6 h-6 text-primary" />
              </div>
            </div>

            {/* Status Bar */}
            <div className="w-full h-1 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  card.status === 'healthy' ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-red-500'
                }`}
                style={{
                  width: card.status === 'healthy' ? '100%' : '60%',
                }}
              />
            </div>

            <p className="text-xs text-primary mt-3 font-semibold">
              {card.status === 'healthy' ? '✓ Optimal' : '⚠ Warning'}
            </p>
          </div>
        )
      })}
    </>
  )
}
