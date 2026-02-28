'use client'

import React from 'react'
import { Code2, Copy } from 'lucide-react'

interface CodeEditorProps {
  code: string
  highlightedLines?: number[]
}

export function CodeEditor({ code, highlightedLines = [] }: CodeEditorProps) {
  const lines = code.split('\n')
  const [copied, setCopied] = React.useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white border border-gray-300 rounded-lg flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-cyan-50 to-transparent">
        <div className="flex items-center gap-3">
          <div className="bg-secondary p-2 rounded-lg">
            <Code2 className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Generated Code</h3>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-5 py-2 rounded-lg bg-primary text-primary-foreground hover:shadow-lg text-sm font-semibold transition-all hover:bg-blue-700"
        >
          <Copy className="w-4 h-4" />
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>

      <div className="flex-1 overflow-auto bg-gray-50 p-6 font-mono text-base m-4 rounded-lg border border-gray-300">
        <div className="space-y-0">
          {lines.map((line, index) => {
            const lineNum = index + 1
            const isHighlighted = highlightedLines.includes(lineNum)

            return (
              <div
                key={index}
                className={`flex gap-6 py-1 px-4 ${
                  isHighlighted ? 'bg-red-100 border-l-4 border-red-500' : 'hover:bg-gray-50'
                }`}
              >
                <span
                  className={`w-12 text-right flex-shrink-0 font-semibold ${
                    isHighlighted ? 'text-red-600' : 'text-gray-500'
                  }`}
                >
                  {lineNum}
                </span>
                <code className={`flex-1 ${isHighlighted ? 'text-red-700 font-semibold' : 'text-gray-800'}`}>
                  {line || '\u00A0'}
                </code>
              </div>
            )
          })}
        </div>
      </div>

      <div className="px-6 py-4 text-sm text-gray-600 border-t border-gray-200 bg-gray-50">
        <p className="font-semibold">Language: <span className="text-primary">C++</span> | Total Lines: <span className="text-primary font-bold">{lines.length}</span></p>
      </div>
    </div>
  )
}
