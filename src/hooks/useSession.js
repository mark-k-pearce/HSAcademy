// File: src/hooks/useSession.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export function useSession() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession()

        if (error || !data.session) {
          console.warn('No valid session — clearing cookies')

          // 🚫 Don't trigger redirect loops
          document.cookie = 'sb-access-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
          document.cookie = 'sb-refresh-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'

          localStorage.clear()
          sessionStorage.clear()

          router.replace('/login')
          return
        }
      } catch (err) {
        console.error('Unexpected session error:', err)
        router.replace('/login')
      } finally {
        setLoading(false)
      }
    }

    checkSession()
  }, [router])

  return { loading }
}
