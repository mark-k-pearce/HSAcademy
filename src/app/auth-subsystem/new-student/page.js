// File: src/app/auth-subsystem/new-student/page.js
'use client'

import { useRouter } from 'next/navigation'
import AuthPageContainer from '@/components/UI/AuthPageContainer'
import PageHeader from '@/components/UI/PageHeader'
import LoginMethodSelector from '@/components/UI/LoginMethodSelector'
import BackButton from '@/components/UI/BackButton'

export default function NewStudentLoginPage() {
  const router = useRouter()

  const goGoogleLogin = () => router.push('/auth-subsystem/google/login?role=new')
  const goEmailLogin = () => router.push('/auth-subsystem/email/login?role=new')

  return (
    <AuthPageContainer>
      <PageHeader
        title="New Student Login"
        subtitle="Choose how you would like to create your new Head Start Academy account."
      />

      <LoginMethodSelector
        options={[
          {
            label: 'Login with Google',
            onClick: goGoogleLogin,
            primary: true,
          },
          {
            label: 'Login with Email',
            onClick: goEmailLogin,
            primary: false,
          },
        ]}
      />

      <BackButton href="/auth-subsystem/user-welcome" />
    </AuthPageContainer>
  )
}
