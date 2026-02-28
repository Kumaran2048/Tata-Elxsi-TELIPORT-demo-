'use client'

import React, { useState } from 'react'
import { CodeGenWorkbench } from '../codegen/workbench'
import { HistoryPanel } from '../codegen/history'

export function CodeGenPage() {
  const [requirements, setRequirements] = useState(
    'Implement regenerative braking logic for EV motor control'
  )
  const [generatedCode, setGeneratedCode] = useState(`// Regenerative Braking Controller
#include <stdint.h>

const float REGEN_FACTOR = 0.95f;

float calculate_regen_current(float velocity, float brake_force) {
  float regen_current = velocity * brake_force * REGEN_FACTOR;
  return (regen_current > 0) ? regen_current : 0.0f;
}

void apply_regenerative_braking(float motor_speed, float target_decel) {
  if (motor_speed > 0 && target_decel >= 0) {
    float regen_torque = motor_speed * target_decel;
    // Apply calculated torque to motor controller
  }
}`)
  const [status, setStatus] = useState<'idle' | 'generating' | 'validating' | 'complete'>('complete')
  const [complianceIssues, setComplianceIssues] = useState([
    { line: 8, type: 'info', message: 'Ensure constant is defined at module scope' },
  ])

  // Mock history data - in production, this would come from Supabase
  const historyItems = [
    {
      id: '1',
      requirement: 'Implement regenerative braking logic for EV motor control',
      status: 'warning' as const,
      timestamp: '2024-02-28 14:32:00',
      issueCount: 1,
    },
    {
      id: '2',
      requirement: 'Add battery thermal management system with temperature sensors',
      status: 'success' as const,
      timestamp: '2024-02-28 13:15:00',
      issueCount: 0,
    },
    {
      id: '3',
      requirement: 'Implement CAN bus communication protocol for vehicle networking',
      status: 'warning' as const,
      timestamp: '2024-02-28 12:45:00',
      issueCount: 2,
    },
    {
      id: '4',
      requirement: 'Create motor speed controller with PID feedback loop',
      status: 'success' as const,
      timestamp: '2024-02-28 11:20:00',
      issueCount: 0,
    },
    {
      id: '5',
      requirement: 'Develop vehicle diagnostics and fault detection system',
      status: 'warning' as const,
      timestamp: '2024-02-28 10:05:00',
      issueCount: 3,
    },
  ]

  const handleGenerate = async () => {
    setStatus('generating')
    await new Promise(resolve => setTimeout(resolve, 2000))
    setStatus('validating')
    await new Promise(resolve => setTimeout(resolve, 1500))
    setStatus('complete')
  }

  return (
    <div className="flex flex-col gap-8 p-8 bg-gradient-to-br from-gray-50 via-white to-blue-50 min-h-screen">
      {/* Workbench */}
      <CodeGenWorkbench
        requirements={requirements}
        onRequirementsChange={setRequirements}
        generatedCode={generatedCode}
        onGenerateCode={handleGenerate}
        status={status}
        complianceIssues={complianceIssues}
      />

      {/* History Section */}
      <div>
        <HistoryPanel items={historyItems} />
      </div>
    </div>
  )
}
