// File: src/components/AdminHeader.js
'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { clearAuthSession } from '@/lib/clearAuthSession'

export default function AdminHeader() {
  const pathname = usePathname()
  const router = useRouter()

  // Show "Back" on all admin pages EXCEPT the admin home page
  const showBack = pathname !== '/admin-subsystem'

  const handleLogout = async () => {
    await clearAuthSession()
    router.replace('/auth-subsystem/user-welcome')
  }

  return (
    <div className="w-full text-white py-4 px-6 flex justify-between items-center shadow-lg" style={{ background: '#007C91' }}>
      <div className="flex items-center space-x-4">
        {showBack && (
          <Link
            href="/admin-subsystem"
            className="text-lg hover:underline"
          >
            Back
          </Link>
        )}
        <span className="text-lg font-semibold">Admin Portal</span>
      </div>

      <button
        onClick={handleLogout}
        className="text-lg hover:underline cursor-pointer"
      >
        Logout
      </button>
    </div>
  )
}
