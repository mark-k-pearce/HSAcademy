// File: src/components/AuthEventLogger.js
'use client'

import { useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function AuthEventLogger() {
  useEffect(() => {
    console.log('%c[AuthEventLogger Mounted]', 'color: cyan')

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('%c[AUTHEVENT]', 'color: orange', event, session)
      }
    )

    return () => {
      listener?.subscription?.unsubscribe()
    }
  }, [])

  return null
}
