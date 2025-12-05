// File: src/app/admin/user_profiles/edit/[id]/page.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import AdminHeader from '@/components/AdminHeader'

export default function EditUserProfilePage() {
  const router = useRouter()
  const params = useParams()
  const userId = params.id

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    const loadProfile = async () => {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single()

      if (error || !data) {
        setErrorMessage('Failed to load profile.')
        setLoading(false)
        return
      }

      setProfile(data)
      setLoading(false)
    }

    loadProfile()
  }, [userId])

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setErrorMessage('')
    setSuccessMessage('')

    const updates = {
      full_name: profile.full_name,
      email: profile.email,
      grade: profile.grade,
      school: profile.school,
      // student_id intentionally excluded — read-only
      date_of_birth: profile.date_of_birth,
      updated_at: new Date()
    }

    const { error } = await supabase
      .from('user_profiles')
      .update(updates)
      .eq('id', userId)

    setSaving(false)

    if (error) {
      setErrorMessage('Failed to save changes.')
      return
    }

    setSuccessMessage('Profile updated successfully!')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-black text-2xl"
      >
        Loading Profile...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-black"
    >
      <AdminHeader />

      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-8">Edit User Profile</h1>

        {errorMessage && <p className="mb-4 text-red-300 text-lg">{errorMessage}</p>}
        {successMessage && <p className="mb-4 text-green-300 text-lg">{successMessage}</p>}

        {/* 2-COLUMN FORM */}
        <form
          onSubmit={handleSave}
          className="bg-white text-black rounded-xl shadow-lg p-6 max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* FULL NAME */}
          <div>
            <label className="block mb-2 font-semibold">Full Name</label>
            <input
              type="text"
              value={profile.full_name || ''}
              onChange={e => setProfile({ ...profile, full_name: e.target.value })}
              className="w-full p-3 rounded-lg bg-gray-100"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="block mb-2 font-semibold">Email</label>
            <input
              type="email"
              value={profile.email || ''}
              onChange={e => setProfile({ ...profile, email: e.target.value })}
              className="w-full p-3 rounded-lg bg-gray-100"
            />
          </div>

          {/* SCHOOL */}
          <div>
            <label className="block mb-2 font-semibold">School</label>
            <input
              type="text"
              value={profile.school || ''}
              onChange={e => setProfile({ ...profile, school: e.target.value })}
              className="w-full p-3 rounded-lg bg-gray-100"
            />
          </div>

          {/* GRADE */}
          <div>
            <label className="block mb-2 font-semibold">Grade</label>
            <input
              type="text"
              value={profile.grade || ''}
              onChange={e => setProfile({ ...profile, grade: e.target.value })}
              className="w-full p-3 rounded-lg bg-gray-100"
            />
          </div>

          {/* STUDENT ID (READ-ONLY) */}
          <div>
            <label className="block mb-2 font-semibold">Student ID (read-only)</label>
            <input
              type="text"
              value={profile.student_id || ''}
              readOnly
              className="w-full p-3 rounded-lg bg-gray-200 cursor-not-allowed opacity-70"
            />
          </div>

          {/* DATE OF BIRTH */}
          <div>
            <label className="block mb-2 font-semibold">Date of Birth</label>
            <input
              type="date"
              value={profile.date_of_birth || ''}
              onChange={e => setProfile({ ...profile, date_of_birth: e.target.value })}
              className="w-full p-3 rounded-lg bg-gray-100"
            />
          </div>

          {/* SAVE BUTTON */}
          <div className="col-span-1 md:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="w-full py-3 bg-black text-white font-semibold rounded-lg hover:scale-105 transition-transform"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
