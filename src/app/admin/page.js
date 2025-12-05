// File: src/app/admin/page.js
'use client'

import Link from 'next/link'
import AdminHeader from '@/components/AdminHeader'

export default function AdminHomePage() {
  return (
    <div
      className="min-h-screen text-white"
      style={{ background: 'linear-gradient(135deg, #4b79a1 0%, #283e51 100%)' }}
    >
      <AdminHeader />

      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-8">Administrator Portal</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-xl">

          {/* Manage User Profiles */}
          <Link
            href="/admin-subsystem/user_profiles"
            className="px-6 py-4 bg-black text-white rounded-lg hover:scale-105 transition-transform block text-center"
          >
            Edit User Profiles
          </Link>

          {/* Manage Exams (Unified Page) */}
          <Link
            href="/admin-subsystem/exam_list"
            className="px-6 py-4 bg-black text-white rounded-lg hover:scale-105 transition-transform block text-center"
          >
            Manage Exams
          </Link>

          {/* Reports (future) */}
          <button
            disabled
            className="px-6 py-4 bg-black text-white rounded-lg opacity-50 cursor-not-allowed block text-center"
          >
            Run Report (Coming Soon)
          </button>

        </div>
      </div>
    </div>
  )
}
