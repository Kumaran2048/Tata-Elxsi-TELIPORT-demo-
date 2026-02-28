'use client'

import React from 'react'
import { FileText } from 'lucide-react'

interface RequirementsPanelProps {
  requirements: string
  onRequirementsChange: (text: string) => void
}

export function RequirementsPanel({ requirements, onRequirementsChange }: RequirementsPanelProps) {
  return (
    <div className="bg-white border border-gray-300 rounded-lg flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
      {/* Header Section */}
      <div className="flex items-center gap-3 p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-transparent">
        <div className="bg-primary p-2 rounded-lg">
          <FileText className="w-5 h-5 text-primary-foreground" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Requirements</h3>
      </div>
      
      {/* Content Section */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        <textarea
          value={requirements}
          onChange={(e) => onRequirementsChange(e.target.value)}
          placeholder="Describe the code you want to generate..."
          className="flex-1 p-4 resize-none focus:ring-2 focus:ring-primary text-base leading-relaxed font-mono border border-gray-300 rounded-lg bg-gray-50 text-gray-800 placeholder-gray-500"
        />

        {/* Tips Box */}
        <div className="space-y-2 text-sm text-gray-700 bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="font-bold text-gray-900 text-base">Tips:</p>
          <ul className="space-y-1 list-disc list-inside text-gray-800">
            <li>Be specific about functionality</li>
            <li>Mention safety constraints</li>
            <li>Include performance requirements</li>
            <li>Reference standards (MISRA, ASPICE)</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
