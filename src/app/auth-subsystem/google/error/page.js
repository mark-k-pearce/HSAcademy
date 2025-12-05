'use client'

import CenteredCard from '@/components/UI/CenteredCard'
import PageHeader from '@/components/UI/PageHeader'
import PrimaryButton from '@/components/UI/PrimaryButton'

export default function GoogleErrorPage() {
  return (
    <CenteredCard className="border border-red-300">
      <PageHeader
        title="Google Login Error"
        subtitle="Something went wrong during Google sign-in. Please try again or use a different login method."
      />

      <PrimaryButton
        onClick={() => (window.location.href = '/auth-subsystem/user-welcome')}
        className="w-full mt-4"
      >
        Back to Login
      </PrimaryButton>
    </CenteredCard>
  )
}
