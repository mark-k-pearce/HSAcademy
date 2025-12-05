'use client'

import { useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function ResetAuthPage() {
  const router = useRouter()

  useEffect(() => {
    const doReset = async () => {
      console.log("Resetting authentication state...")

      localStorage.clear()
      sessionStorage.clear()
      await supabase.auth.signOut()

      router.replace('/auth-subsystem/user-welcome')
    }

    doReset()
  }, [])

  return <div>Resetting Authentication…</div>
}
