'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function GoogleCallbackPage() {
  const router = useRouter()
  const hasRedirected = useRef(false)

  useEffect(() => {
    const run = async () => {
      // Prevent multiple redirects
      if (hasRedirected.current) return

      // Handle hash fragment if present (PKCE flow)
      if (typeof window !== 'undefined' && window.location.hash) {
        const hash = window.location.hash.substring(1)
        const hashParams = new URLSearchParams(hash)
        const accessToken = hashParams.get('access_token')
        const refreshToken = hashParams.get('refresh_token')

        if (accessToken) {
          await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken || '',
          })
          // Clean up hash from URL
          window.history.replaceState(null, '', window.location.pathname + window.location.search)
        }
      }

      // Poll for session (allows time for session to be established)
      let session = null
      for (let i = 0; i < 30; i++) {
        const { data, error } = await supabase.auth.getSession()

        if (error) {
          console.error('Session error:', error)
        }

        if (data?.session) {
          session = data.session
          break
        }

        await new Promise(r => setTimeout(r, 200))
      }

      if (hasRedirected.current) return

      if (!session?.user) {
        hasRedirected.current = true
        router.replace('/auth-subsystem/google/error')
        return
      }

      const userId = session.user.id

      // Check for user profile
      const { data: profile, error: profileError } = await supabase
        .from('user_profiles')
        .select('id, full_name, role')
        .eq('id', userId)
        .maybeSingle()

      if (hasRedirected.current) return

      const isAdmin = profile?.role === 'admin'
      const hasProfile = !!profile && !profileError

      // Determine redirect path
      let redirectPath
      if (isAdmin) {
        redirectPath = '/admin-subsystem'
      } else if (hasProfile) {
        redirectPath = '/student-subsystem'
      } else {
        redirectPath = '/auth-subsystem/profile-create'
      }

      hasRedirected.current = true
      router.replace(redirectPath)
    }

    run()
  }, [router])

  return (
    <div className="min-h-screen bg-black text-lime-400 p-16 font-mono text-center flex flex-col justify-center items-center">
      <h1 className="text-2xl font-bold">Logging you in…</h1>
      <p className="mt-8 text-xl">Welcome back!</p>
    </div>
  )
}
