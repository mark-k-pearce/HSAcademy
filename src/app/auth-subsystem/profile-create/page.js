// File: src/app/auth-subsystem/profile-create/page.js
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import generateStudentId from '@/lib/generateStudentId'
import AuthPageContainer from '@/components/UI/AuthPageContainer'
import PageHeader from '@/components/UI/PageHeader'
import FormInput from '@/components/UI/FormInput'
import BackButton from '@/components/UI/BackButton'
import PageLoadingState from '@/components/UI/PageLoadingState'
import ErrorMessage from '@/components/UI/ErrorMessage'
import PrimaryButton from '@/components/UI/PrimaryButton'

export default function ProfileCreatePage() {
  const router = useRouter()

  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [school, setSchool] = useState('')
  const [grade, setGrade] = useState('')
  const [dateOfBirth, setDOB] = useState('')

  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [checkingProfile, setCheckingProfile] = useState(true)

  // Check if profile already exists when page loads
  useEffect(() => {
    const checkExistingProfile = async () => {
      try {
        const { data: { session }, error: sessionError } = await supabase.auth.getSession()
        if (sessionError || !session?.user) {
          setCheckingProfile(false)
          return
        }

        const userId = session.user.id

        // Check by ID first
        let { data: profile, error: profileError } = await supabase
          .from('user_profiles')
          .select('id, full_name, role')
          .eq('id', userId)
          .maybeSingle()

        // If not found by ID, try by email
        if (!profile && session.user.email && profileError?.code === 'PGRST116') {
          const emailResult = await supabase
            .from('user_profiles')
            .select('id, full_name, role')
            .eq('email', session.user.email)
            .maybeSingle()
          
          if (emailResult.data) {
            profile = emailResult.data
            profileError = null
          }
        }

        if (profile && !profileError) {
          // Profile exists, redirect to appropriate page
          if (profile.role === 'admin') {
            router.replace('/admin-subsystem')
          } else {
            router.replace('/student-subsystem')
          }
          return
        }

        setCheckingProfile(false)
      } catch (err) {
        console.error("❌ Error checking for existing profile:", err)
        setCheckingProfile(false)
      }
    }

    checkExistingProfile()
  }, [router])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)

    if (!firstName.trim() || !lastName.trim()) {
      setError("Please enter both first and last name.")
      setSaving(false)
      return
    }

    // Get authenticated user
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()
    if (sessionError || !session?.user) {
      setError("Session expired. Please log in again.")
      setSaving(false)
      router.replace('/auth-subsystem/user-welcome')
      return
    }

    const user = session.user
    const fullName = `${firstName.trim()} ${lastName.trim()}`

    const profilePayload = {
      id: user.id,
      email: user.email,
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      full_name: fullName,
      school,
      grade,
      date_of_birth: dateOfBirth,
      student_id: generateStudentId(),
      role: 'student'
    }

    // Insert profile (NOT upsert)
    const { error: insertError } = await supabase
      .from('user_profiles')
      .insert(profilePayload)

    setSaving(false)

    if (insertError) {
      console.error(insertError)
      setError("Failed to create profile. Please try again.")
      return
    }

    router.replace('/student-subsystem')
  }

  if (checkingProfile) {
    return <PageLoadingState message="Checking your profile..." />
  }

  return (
    <AuthPageContainer>
      <form onSubmit={handleSubmit} className="space-y-6">
        <PageHeader
          title="Create Your Profile"
          subtitle="This helps us personalise your experience at Head Start Academy."
        />

        {error && <ErrorMessage message={error} />}

        <FormInput
          label="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />

        <FormInput
          label="Last Name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />

        <FormInput
          label="School"
          value={school}
          onChange={(e) => setSchool(e.target.value)}
        />

        <FormInput
          label="Grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />

        <FormInput
          label="Date of Birth"
          type="date"
          value={dateOfBirth}
          onChange={(e) => setDOB(e.target.value)}
        />

        <PrimaryButton type="submit" disabled={saving} className="w-full py-3">
          {saving ? "Saving..." : "Save Profile"}
        </PrimaryButton>

        <BackButton href="/auth-subsystem/user-welcome" />
      </form>
    </AuthPageContainer>
  )
}
