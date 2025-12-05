// File: src/app/auth-subsystem/email/login/page.js
'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

import PageContainer from '@/components/ui/PageContainer'
import GenericHeader from '@/components/ui/GenericHeader'
import CardPanel from '@/components/ui/CardPanel'
import SectionHeading from '@/components/ui/SectionHeading'
import PrimaryButton from '@/components/ui/PrimaryButton'
import ErrorMessage from '@/components/ui/ErrorMessage'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function EmailLoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const role = searchParams.get('role') || 'new'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    console.log("📩 Email login attempt:", { email, role })

    const { data, error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (loginError) {
      console.error("Email login error:", loginError)
      setError("Invalid email or password.")
      setLoading(false)
      return
    }

    console.log("🟢 Email login success:", data)
    router.replace(`/auth-subsystem/email/verify?role=${role}`)
  }

  return (
    <PageContainer>
      <GenericHeader
        title="Head Start Academy"
        subtitle="Email Login"
      />

      <div className="flex justify-center mt-10 px-6">
        <CardPanel>

          <SectionHeading
            title="Login with Email"
            subtitle="Enter your email and password to continue"
          />

          <form onSubmit={handleLogin} className="space-y-4">

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>

            {loading ? (
              <LoadingSpinner message="Signing you in..." />
            ) : (
              <PrimaryButton type="submit">
                Login
              </PrimaryButton>
            )}

            {error && <ErrorMessage message={error} />}

            <button
              type="button"
              onClick={() => router.push(`/auth-subsystem/email/forgot?role=${role}`)}
              className="w-full text-sm text-blue-600 hover:underline mt-2"
            >
              Forgot your password?
            </button>

            <button
              type="button"
              onClick={() => router.push('/auth-subsystem/user-welcome')}
              className="w-full text-sm text-gray-600 hover:underline mt-1"
            >
              ← Back
            </button>

          </form>

        </CardPanel>
      </div>
    </PageContainer>
  )
}
