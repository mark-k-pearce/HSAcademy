// File: src/app/auth-subsystem/user-welcome/page.js
'use client'

import { useRouter } from 'next/navigation'
import AuthPageContainer from '@/components/UI/AuthPageContainer'
import PageHeader from '@/components/UI/PageHeader'
import LoginMethodSelector from '@/components/UI/LoginMethodSelector'

export default function UserWelcomePage() {
  const router = useRouter()

  // Navigation helpers
  const goNewStudent = () => router.push('/auth-subsystem/new-student')
  const goReturningStudent = () => router.push('/auth-subsystem/returning-student')

  return (
    <AuthPageContainer>
      <PageHeader
        title="Welcome to Head Start Academy"
        subtitle="Please choose how you would like to log in."
      />

      <LoginMethodSelector
        options={[
          {
            label: 'I am a New Student',
            onClick: goNewStudent,
            primary: true,
          },
          {
            label: 'I am a Returning Student',
            onClick: goReturningStudent,
            primary: false,
          },
        ]}
      />
    </AuthPageContainer>
  )
}
