// File: src/app/auth-subsystem/email/forgot/page.js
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

export default function ForgotPasswordPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const role = searchParams.get('role') || 'returning'

  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSendReset = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    console.log("📩 Sending password reset email:", { email })

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: `${window.location.origin}/auth-subsystem/email/reset?role=${role}`
      }
    )

    if (resetError) {
      console.error(resetError)
      setError("We couldn’t send the reset email. Please check the address and try again.")
      setLoading(false)
      return
    }

    setLoading(false)
    setSent(true)
  }

  return (
    <PageContainer>
      <GenericHeader
        title="Head Start Academy"
        subtitle="Reset Password"
      />

      <div className="flex justify-center mt-10 px-6">
        <CardPanel>

          {!sent && (
            <>
              <SectionHeading
                title="Forgot Your Password?"
                subtitle="Enter your email and we’ll send a reset link."
              />

              <form onSubmit={handleSendReset} className="space-y-4">

                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full px-3 py-2 border rounded-md"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {loading ? (
                  <LoadingSpinner message="Sending email…" />
                ) : (
                  <PrimaryButton type="submit">
                    Send Reset Link
                  </PrimaryButton>
                )}

                {error && <ErrorMessage message={error} />}

                <button
                  type="button"
                  onClick={() => router.push(`/auth-subsystem/email/login?role=${role}`)}
                  className="w-full text-sm text-gray-600 hover:underline mt-2"
                >
                  ← Back to Login
                </button>
              </form>
            </>
          )}

          {sent && (
            <>
              <h2 className="text-xl font-bold text-center">Email Sent!</h2>
              <p className="text-gray-600 text-center">
                Please check your inbox for a link to reset your password.
              </p>

              <PrimaryButton
                type="button"
                onClick={() => router.push(`/auth-subsystem/email/login?role=${role}`)}
              >
                Return to Login
              </PrimaryButton>
            </>
          )}

        </CardPanel>
      </div>
    </PageContainer>
  )
}
