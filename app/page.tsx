'use client'

import { DashboardLayout } from '@/components/dashboard/layout'
import { OverviewPage } from '@/components/dashboard/pages/overview'
import { CodeGenPage } from '@/components/dashboard/pages/codegen'
import { CompliancePage } from '@/components/dashboard/pages/compliance'
import { OTAPage } from '@/components/dashboard/pages/ota'
import { useState } from 'react'

export default function Home() {
  const [currentPage, setCurrentPage] = useState<'overview' | 'codegen' | 'compliance' | 'ota'>('overview')

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <OverviewPage />
      case 'codegen':
        return <CodeGenPage />
      case 'compliance':
        return <CompliancePage />
      case 'ota':
        return <OTAPage />
      default:
        return <OverviewPage />
    }
  }

  return (
    <DashboardLayout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </DashboardLayout>
  )
}
