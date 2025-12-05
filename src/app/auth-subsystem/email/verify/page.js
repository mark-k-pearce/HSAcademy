// File: src/app/auth-subsystem/email/verify/page.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import AuthPageContainer from '@/components/UI/AuthPageContainer'
import PageHeader from '@/components/UI/PageHeader'
import PageLoadingState from '@/components/UI/PageLoadingState'
import PrimaryButton from '@/components/UI/PrimaryButton'

export default function EmailVerifyPage() {
  const router = useRouter()

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const completeVerification = async () => {

      const { data: { session }, error: sessionError } =
        await supabase.auth.getSession()

      if (sessionError || !session?.user) {
        setError("Verification failed. Please try logging in again.")
        setLoading(false)
        return
      }

      const userId = session.user.id

      const { data: profile, error: profileError } = await supabase
        .from('user_profiles')
        .select('id, full_name, role')
        .eq('id', userId)
        .maybeSingle()

      const isAdmin = profile?.role === 'admin'
      const hasProfile = !!profile && !profileError

      setLoading(false)

      // Determine redirect path
      if (isAdmin) {
        router.replace('/admin-subsystem')
      } else if (hasProfile) {
        router.replace('/student-subsystem')
      } else {
        router.replace('/auth-subsystem/profile-create')
      }
    }

    completeVerification()
  }, [router])

  if (loading && !error) {
    return <PageLoadingState message="Verifying... Please wait while we verify your login..." />
  }

  return (
    <AuthPageContainer maxWidth="md">
      {error ? (
        <>
          <PageHeader
            title="Verification Failed"
            subtitle={error}
          />
          <PrimaryButton onClick={() => router.push('/auth-subsystem/user-welcome')}>
            Back to Login
          </PrimaryButton>
        </>
      ) : (
        <PageLoadingState message="Verifying..." fullScreen={false} />
      )}
    </AuthPageContainer>
  )
}
