// File: src/app/auth-subsystem/returning-student/page.js
'use client'

import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import { clearAuthSession } from '@/lib/clearAuthSession'
import AuthPageContainer from '@/components/UI/AuthPageContainer'
import PageHeader from '@/components/UI/PageHeader'
import LoginMethodSelector from '@/components/UI/LoginMethodSelector'
import BackButton from '@/components/UI/BackButton'

export default function ReturningStudentLoginPage() {
  const router = useRouter()

  const handleGoogleLogin = async () => {
    // Clear any existing session before starting new login
    await clearAuthSession()
    
    // Start OAuth flow
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        queryParams: { access_type: 'offline', prompt: 'consent' },
        redirectTo: `${window.location.origin}/auth-subsystem/google/callback?role=returning`,
      },
    })
  }

  const handleEmailLogin = () => {
    router.push('/auth-subsystem/email/login?role=returning')
  }

  return (
    <AuthPageContainer>
      <PageHeader
        title="Returning Student Login"
        subtitle="Welcome back! Please choose your login method."
      />

      <LoginMethodSelector
        options={[
          {
            label: 'Login with Google',
            onClick: handleGoogleLogin,
            primary: true,
          },
          {
            label: 'Login with Email',
            onClick: handleEmailLogin,
            primary: false,
          },
        ]}
      />

      <BackButton href="/auth-subsystem/user-welcome" />
    </AuthPageContainer>
  )
}
