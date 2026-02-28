'use client'

import React from 'react'
import { Zap, Check, AlertCircle, Loader } from 'lucide-react'
import { CodeEditor } from './editor'
import { RequirementsPanel } from './requirements'
import { CompliancePanel } from './compliance'

interface ComplianceIssue {
  line: number
  type: 'error' | 'warning' | 'info'
  message: string
}

interface CodeGenWorkbenchProps {
  requirements: string
  onRequirementsChange: (text: string) => void
  generatedCode: string
  onGenerateCode: () => Promise<void>
  status: 'idle' | 'generating' | 'validating' | 'complete'
  complianceIssues: ComplianceIssue[]
}

export function CodeGenWorkbench({
  requirements,
  onRequirementsChange,
  generatedCode,
  onGenerateCode,
  status,
  complianceIssues,
}: CodeGenWorkbenchProps) {
  const isProcessing = status !== 'idle' && status !== 'complete'

  return (
    <div className="p-8 w-full flex flex-col gap-8 bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">AI Code Generator</h1>
        <p className="text-gray-600">Generate compliant C++ code with real-time MISRA & ASPICE validation</p>
      </div>

      {/* Compliance Status Bar */}
      <div className="bg-white border-l-4 border-blue-500 p-6 flex items-center justify-between rounded-lg shadow-sm hover:shadow-md transition-shadow flex-shrink-0">
        <div className="flex items-center gap-4">
          {status === 'complete' && complianceIssues.length === 0 && (
            <>
              <div className="bg-green-100 p-3 rounded-full flex-shrink-0">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="font-bold text-green-600 text-lg">COMPLIANT ✓</p>
                <p className="text-gray-700">Code passes all MISRA & ASPICE checks</p>
              </div>
            </>
          )}
          {status === 'complete' && complianceIssues.length > 0 && (
            <>
              <div className="bg-red-100 p-3 rounded-full flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="font-bold text-red-600 text-lg">{complianceIssues.length} COMPLIANCE ISSUES FOUND!</p>
                <p className="text-gray-700">Review compliance panel below for details and fixes</p>
              </div>
            </>
          )}
          {isProcessing && (
            <>
              <div className="bg-blue-100 p-3 rounded-full flex-shrink-0">
                <Loader className="w-6 h-6 text-blue-600 animate-spin" />
              </div>
              <div>
                <p className="font-bold text-blue-600 text-lg">
                  {status === 'generating' ? 'GENERATING CODE...' : 'VALIDATING COMPLIANCE...'}
                </p>
                <p className="text-gray-700">
                  {status === 'generating' 
                    ? 'AI is generating code based on your requirements' 
                    : 'Running MISRA & ASPICE compliance checks'}
                </p>
              </div>
            </>
          )}
        </div>
        <button
          onClick={onGenerateCode}
          disabled={isProcessing}
          className="flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-bold text-lg hover:shadow-lg disabled:opacity-50 transition-all whitespace-nowrap flex-shrink-0"
        >
          <Zap className="w-5 h-5" />
          {isProcessing ? 'Processing...' : 'Generate Code'}
        </button>
      </div>

      {/* Two-pane layout - Takes up available space */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1 min-h-0">
        {/* Left: Requirements */}
        <RequirementsPanel
          requirements={requirements}
          onRequirementsChange={onRequirementsChange}
        />

        {/* Right: Code Editor */}
        <CodeEditor
          code={generatedCode}
          highlightedLines={complianceIssues.map(i => i.line)}
        />
      </div>

      {/* Bottom: Compliance Issues - Only shows if there are issues */}
      {complianceIssues.length > 0 && (
        <div className="flex-shrink-0">
          <CompliancePanel issues={complianceIssues} />
        </div>
      )}
    </div>
  )
}
