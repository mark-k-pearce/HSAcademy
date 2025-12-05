'use client'

import { supabase } from '@/lib/supabaseClient'
import { useSearchParams } from 'next/navigation'
import { clearAuthSession } from '@/lib/clearAuthSession'
import AuthPageContainer from '@/components/UI/AuthPageContainer'
import PageHeader from '@/components/UI/PageHeader'
import PrimaryButton from '@/components/UI/PrimaryButton'

export default function GoogleLoginPage() {
  const params = useSearchParams()
  const role = params.get('role') || 'new'

  const handleGoogleLogin = async () => {
    // Clear any existing session before starting new login
    await clearAuthSession()
    
    // Start OAuth flow
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth-subsystem/google/callback?role=${role}`,
      },
    })
  }

  return (
    <AuthPageContainer>
      <PageHeader
        title="Login with Google"
        subtitle={
          role === 'returning'
            ? 'Welcome back! Sign in using your Google account.'
            : 'Sign in to continue with your Google account.'
        }
      />

      <PrimaryButton onClick={handleGoogleLogin} className="w-full py-4 text-lg">
        Sign in with Google
      </PrimaryButton>
    </AuthPageContainer>
  )
}
