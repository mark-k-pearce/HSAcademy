// File: src/app/admin/error/page.js
'use client'

import CenteredCard from '@/components/UI/CenteredCard'
import PageHeader from '@/components/UI/PageHeader'
import ActionButton from '@/components/UI/ActionButton'

export default function AdminErrorPage({ searchParams }) {
  const message = searchParams?.message || "Unknown error."

  return (
    <CenteredCard className="text-center">
      <PageHeader
        title="Error Updating Database"
        subtitle="The database update failed."
        center={true}
      />

      <div className="mb-8">
        <p className="text-red-700 break-all font-semibold">{message}</p>
      </div>

      <ActionButton href="/admin-subsystem" className="px-8 py-4 text-xl">
        Back to Admin Portal
      </ActionButton>
    </CenteredCard>
  )
}
