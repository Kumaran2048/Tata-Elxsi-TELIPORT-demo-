'use client'

import React, { useState, useEffect } from 'react'
import { TelemetryCards } from '../telemetry/cards'
import { TelemetryChart } from '../telemetry/chart'
import { AlertsCard } from '../telemetry/alerts'
import { SystemStatus } from '../telemetry/system-status'

export function OverviewPage() {
  const [telemetryData, setTelemetryData] = useState({
    battery_soc: 85.5,
    motor_temp: 45.2,
    tyre_pressure_fl: 32.5,
    tyre_pressure_fr: 32.4,
    tyre_pressure_rl: 31.8,
    tyre_pressure_rr: 31.9,
  })

  const [chartData, setChartData] = useState([
    { time: '12:00', battery: 85.5, temp: 45.2 },
    { time: '12:05', battery: 84.2, temp: 46.8 },
    { time: '12:10', battery: 82.9, temp: 48.1 },
    { time: '12:15', battery: 81.5, temp: 49.5 },
  ])

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetryData(prev => ({
        battery_soc: Math.max(prev.battery_soc - 0.3 + Math.random() * 0.5, 20),
        motor_temp: Math.max(prev.motor_temp - 0.2 + Math.random() * 0.4, 30),
        tyre_pressure_fl: Math.max(prev.tyre_pressure_fl - 0.1 + Math.random() * 0.2, 28),
        tyre_pressure_fr: Math.max(prev.tyre_pressure_fr - 0.1 + Math.random() * 0.2, 28),
        tyre_pressure_rl: Math.max(prev.tyre_pressure_rl - 0.1 + Math.random() * 0.2, 28),
        tyre_pressure_rr: Math.max(prev.tyre_pressure_rr - 0.1 + Math.random() * 0.2, 28),
      }))

      setChartData(prev => [
        ...prev.slice(1),
        {
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          battery: Math.max(Math.random() * 100, 20),
          temp: 40 + Math.random() * 20,
        },
      ])
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="p-8 space-y-6">
      {/* Telemetry Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <TelemetryCards telemetryData={telemetryData} />
      </div>

      {/* Charts and Status Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Telemetry Chart */}
        <div className="lg:col-span-2">
          <TelemetryChart chartData={chartData} />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <SystemStatus />
          <AlertsCard telemetryData={telemetryData} />
        </div>
      </div>
    </div>
  )
}
