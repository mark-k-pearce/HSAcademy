// File: src/app/auth-subsystem/email/reset/page.js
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

export default function ResetPasswordPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const role = searchParams.get('role') || 'returning'

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleReset = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (password !== confirm) {
      setError("Passwords do not match.")
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.")
      setLoading(false)
      return
    }

    console.log("🔐 Resetting password…")

    // Confirm recovery session exists
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      setError("Your session has expired. Please request another reset link.")
      setLoading(false)
      return
    }

    const { error: updateError } = await supabase.auth.updateUser({
      password
    })

    if (updateError) {
      console.error(updateError)
      setError("We couldn’t update your password. Please try again or request a new reset link.")
      setLoading(false)
      return
    }

    setSuccess(true)
    setLoading(false)
  }

  const goToLogin = () => {
    router.replace(`/auth-subsystem/email/login?role=${role}`)
  }

  const goContinue = () => {
    router.replace(`/auth-subsystem/email/verify?role=${role}`)
  }

  return (
    <PageContainer>
      <GenericHeader
        title="Head Start Academy"
        subtitle="Set a New Password"
      />

      <div className="flex justify-center mt-10 px-6">
        <CardPanel>

          {!success && (
            <>
              <SectionHeading
                title="Reset Your Password"
                subtitle="Enter your new password below."
              />

              <form onSubmit={handleReset} className="space-y-4">

                <div>
                  <label className="block text-sm font-medium mb-1">New Password</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Confirm Password</label>
                  <input
                    type="password"
                    required
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className="w-full px-3 py-2 border rounded-md"
                  />
                </div>

                {loading ? (
                  <LoadingSpinner message="Updating password…" />
                ) : (
                  <PrimaryButton type="submit">
                    Update Password
                  </PrimaryButton>
                )}

                {error && <ErrorMessage message={error} />}

              </form>
            </>
          )}

          {success && (
            <>
              <h2 className="text-lg font-bold text-center text-green-600">
                Password Updated!
              </h2>
              <p className="text-gray-600 text-center">
                You can now continue.
              </p>

              <PrimaryButton type="button" onClick={goContinue}>
                Continue
              </PrimaryButton>

              <button
                onClick={goToLogin}
                className="w-full text-sm text-gray-600 hover:underline mt-2"
                type="button"
              >
                Back to Login
              </button>
            </>
          )}

        </CardPanel>
      </div>
    </PageContainer>
  )
}
