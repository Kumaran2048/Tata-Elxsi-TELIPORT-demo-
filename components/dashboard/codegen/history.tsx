'use client'

import React from 'react'
import { History as HistoryIcon, CheckCircle, AlertCircle, Clock } from 'lucide-react'

interface HistoryItem {
  id: string
  requirement: string
  status: 'success' | 'warning' | 'error' | 'pending'
  timestamp: string
  issueCount: number
}

interface HistoryPanelProps {
  items: HistoryItem[]
  isLoading?: boolean
}

export function HistoryPanel({ items, isLoading = false }: HistoryPanelProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-orange-600" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-600" />
      default:
        return <Clock className="w-5 h-5 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-50 border-l-4 border-green-500'
      case 'warning':
        return 'bg-orange-50 border-l-4 border-orange-500'
      case 'error':
        return 'bg-red-50 border-l-4 border-red-500'
      default:
        return 'bg-gray-50 border-l-4 border-gray-500'
    }
  }

  const getStatusBadge = (status: string, issueCount: number) => {
    if (status === 'success') {
      return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">COMPLIANT</span>
    }
    return <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">{issueCount} Issues</span>
  }

  return (
    <div className="bg-white border border-gray-300 rounded-lg shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3 p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-transparent">
        <div className="bg-purple-600 p-2 rounded-lg">
          <HistoryIcon className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">Generation History</h3>
      </div>

      {/* Content */}
      <div className="overflow-x-auto">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">
            <div className="animate-pulse">Loading history...</div>
          </div>
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p>No code generations yet. Generate your first code to see it here!</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Requirement</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Status</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr
                  key={item.id}
                  className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${getStatusColor(item.status)}`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 flex-shrink-0">
                        {getStatusIcon(item.status)}
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-800 font-medium text-sm line-clamp-2">{item.requirement}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      {getStatusBadge(item.status, item.issueCount)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-600 text-sm whitespace-nowrap">{item.timestamp}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
