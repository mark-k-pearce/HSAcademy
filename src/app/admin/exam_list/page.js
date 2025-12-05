// File: src/app/admin/exam_list/page.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import AdminHeader from '@/components/AdminHeader'
import Link from 'next/link'

export default function ExamListPage() {
  const router = useRouter()

  const [exams, setExams] = useState([])
  const [loadingUser, setLoadingUser] = useState(true)
  const [loadingExams, setLoadingExams] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    // ──────────────────────────────────
    // TEMP: expose supabase to browser console for debugging
    // Remove after we fix the issue
    window.supabase = supabase
    // ──────────────────────────────────

    const init = async () => {
      setErrorMessage('')

      // 1) Get PKCE-authenticated user
      const {
        data: { user },
        error: sessionError,
      } = await supabase.auth.getUser()

      if (sessionError || !user) {
        console.error('User not logged in:', sessionError)
        router.replace('/login')
        return
      }

      // 2) Check admin role
      const { data: profile, error: profileError } = await supabase
        .from('user_profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (profileError || !profile) {
        console.error('User profile not found for:', user.id, profileError)
        router.replace('/login')
        return
      }

      if (profile.role !== 'admin') {
        console.warn('Non-admin attempted admin access:', user.id)
        router.replace('/dashboard')
        return
      }

      setLoadingUser(false)

      // 3) Load exams AFTER admin verification
      const { data: examData, error: examError } = await supabase
        .from('exams')
        .select('*')
        .order('created_at', { ascending: false })

      if (examError) {
        console.error('Error loading exams:', examError)
        setErrorMessage(examError.message)
        setExams([])
      } else {
        setExams(examData || [])
      }

      setLoadingExams(false)
    }

    init()
  }, [router])

  if (loadingUser || loadingExams) {
    return (
      <div
        className="min-h-screen text-white"
        style={{ background: 'linear-gradient(135deg, #4b79a1 0%, #283e51 100%)' }}
      >
        <AdminHeader />
        <div className="container mx-auto px-6 py-12">
          <p className="text-xl">Loading exams…</p>
        </div>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen text-white"
      style={{ background: 'linear-gradient(135deg, #4b79a1 0%, #283e51 100%)' }}
    >
      <AdminHeader />

      <div className="container mx-auto px-6 py-12">

        <h1 className="text-3xl font-bold mb-6">Manage Exams</h1>

        {errorMessage && (
          <div className="mb-4 text-red-500 font-semibold">
            {errorMessage}
          </div>
        )}

        <div className="bg-white text-black p-6 rounded-xl shadow-lg overflow-x-auto mb-10">
          <table className="min-w-[900px] w-full">
            <thead>
              <tr className="border-b">
                <th className="py-3">Title</th>
                <th className="py-3">Reference</th>
                <th className="py-3">Type</th>
                <th className="py-3">Plan</th>
                <th className="py-3">Published</th>
                <th className="py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {exams.length === 0 ? (
                <tr><td className="py-4">No exams found.</td></tr>
              ) : (
                exams.map(exam => (
                  <tr key={exam.id} className="border-b">
                    <td className="py-3">{exam.title}</td>
                    <td className="py-3">{exam.reference_code}</td>
                    <td className="py-3">{exam.exam_type}</td>
                    <td className="py-3">{exam.plan_type}</td>
                    <td className="py-3">{exam.is_published ? 'Yes' : 'No'}</td>
                    <td className="py-3 text-center">
                      <Link
                        href={`/admin-subsystem/exam_edit/${exam.id}`}
                        className="px-4 py-2 bg-black text-white rounded-lg hover:scale-105 transition-transform"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <Link
          href="/admin-subsystem/exam_create"
          className="px-6 py-4 bg-black text-white rounded-lg hover:scale-105 transition-transform block text-center max-w-xs"
        >
          Create New Exam
        </Link>

      </div>
    </div>
  )
}
