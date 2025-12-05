// File: src/app/admin/success/page.js
'use client'

import CenteredCard from '@/components/UI/CenteredCard'
import PageHeader from '@/components/UI/PageHeader'
import ActionButton from '@/components/UI/ActionButton'

export default function AdminSuccessPage() {
  return (
    <CenteredCard className="text-center">
      <PageHeader
        title="Database Update Complete"
        center={true}
      />

      <ActionButton href="/admin-subsystem" className="px-8 py-4 text-xl mt-6">
        Back to Admin Portal
      </ActionButton>
    </CenteredCard>
  )
}
