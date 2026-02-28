'use client'

import React from 'react'
import { AlertCircle, AlertTriangle, Info } from 'lucide-react'

interface ComplianceIssue {
  line: number
  type: 'error' | 'warning' | 'info'
  message: string
}

interface CompliancePanelProps {
  issues: ComplianceIssue[]
}

export function CompliancePanel({ issues }: CompliancePanelProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-600" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-orange-600" />
      case 'info':
        return <Info className="w-5 h-5 text-blue-600" />
      default:
        return null
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'error':
        return 'bg-red-100 border-red-400 border-l-4'
      case 'warning':
        return 'bg-orange-100 border-orange-400 border-l-4'
      case 'info':
        return 'bg-blue-100 border-blue-400 border-l-4'
      default:
        return 'bg-gray-100 border-gray-400 border-l-4'
    }
  }

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">Compliance Issues</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {issues.map((issue, index) => (
          <div
            key={index}
            className={`p-5 rounded-lg border-2 ${getTypeColor(issue.type)}`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-1">{getIcon(issue.type)}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <p className="font-bold text-gray-900 text-base">Line {issue.line}</p>
                  <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${
                    issue.type === 'error' ? 'bg-red-500 text-white' :
                    issue.type === 'warning' ? 'bg-orange-500 text-white' :
                    'bg-blue-500 text-white'
                  }`}>
                    {issue.type}
                  </span>
                </div>
                <p className="text-base text-gray-800 font-medium">{issue.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-5 rounded-lg bg-gray-100 border-l-4 border-gray-400">
        <p className="text-base text-gray-800">
          <span className="font-bold text-gray-900">Compliance Status:</span> Review all issues above. Code must pass all compliance checks before deployment to production systems.
        </p>
      </div>
    </div>
  )
}
