// File: src/components/DashboardHeader.js
'use client'

import { useRouter } from 'next/navigation'
import { clearAuthSession } from '@/lib/clearAuthSession'

export default function DashboardHeader() {
  const router = useRouter()

  const handleLogout = async () => {
    await clearAuthSession()
    router.replace('/auth-subsystem/user-welcome')
  }

  return (
    <div className="w-full text-white py-4 px-6 flex justify-between items-center shadow-lg" style={{ background: '#007C91' }}>
      <span className="text-lg font-semibold">Student Home Page</span>
      <button
        onClick={handleLogout}
        className="text-lg hover:underline cursor-pointer"
      >
        Logout
      </button>
    </div>
  )
}
