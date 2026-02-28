'use client'

import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface ChartDataPoint {
  time: string
  battery: number
  temp: number
}

interface TelemetryChartProps {
  chartData: ChartDataPoint[]
}

export function TelemetryChart({ chartData }: TelemetryChartProps) {
  return (
    <div className="glass-card p-6">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-foreground">Real-time Telemetry</h3>
        <p className="text-sm text-muted-foreground mt-1">Battery SoC & Motor Temperature Trends</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={chartData}
          margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
        >
          <defs>
            <linearGradient id="colorBattery" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#00d9ff" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(148, 163, 184, 0.1)"
            vertical={false}
          />
          <XAxis
            dataKey="time"
            stroke="rgba(148, 163, 184, 0.5)"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="rgba(148, 163, 184, 0.5)"
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(15, 23, 42, 0.95)',
              border: '1px solid rgba(0, 217, 255, 0.3)',
              borderRadius: '8px',
              color: '#e8eef5',
            }}
            cursor={{ stroke: 'rgba(0, 217, 255, 0.3)', strokeWidth: 2 }}
          />
          <Legend wrapperStyle={{ color: '#94a3b8' }} />
          <Line
            type="monotone"
            dataKey="battery"
            stroke="#00d9ff"
            strokeWidth={2.5}
            dot={false}
            isAnimationActive={true}
            name="Battery SoC (%)"
          />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="#0ea5e9"
            strokeWidth={2.5}
            dot={false}
            isAnimationActive={true}
            name="Motor Temp (°C)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
