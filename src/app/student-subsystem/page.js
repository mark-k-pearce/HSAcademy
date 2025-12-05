// File: src/app/student-subsystem/page.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import DashboardHeader from '@/components/DashboardHeader'

export default function StudentDashboardPage() {
  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [exams, setExams] = useState([])
  const [attemptsByExam, setAttemptsByExam] = useState({})
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    const loadDashboard = async () => {
      setErrorMessage('')
      setLoading(true)

      // ⭐ FIX 1: WAIT FOR SUPABASE SESSION (Google hash needs time)
      let session = null

      for (let i = 0; i < 10; i++) {
        const { data } = await supabase.auth.getSession()
        session = data.session
        if (session?.user) break
        await new Promise(r => setTimeout(r, 250))
      }

      // ⭐ If still no session → treat as unauthenticated
      if (!session?.user) {
        router.replace('/auth-subsystem/user-welcome')
        return
      }

      const userId = session.user.id

      // 2) Load profile
      const { data: prof, error: profErr } = await supabase
        .from('user_profiles')
        .select('full_name')
        .eq('id', userId)
        .single()

      if (profErr || !prof) {
        setErrorMessage('Failed to load your profile.')
        setLoading(false)
        return
      }

      setProfile(prof)

      // 3) Load exams
      const { data: examRows, error: examError } = await supabase
        .from('exams')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })

      if (examError) {
        console.error('Failed to load exams:', examError)
        setErrorMessage('Failed to load available exams.')
        setLoading(false)
        return
      }

      // 4) Load attempts (all attempts per exam)
      const { data: attemptRows, error: attemptError } = await supabase
        .from('exam_attempts')
        .select('*')
        .eq('student_id', userId)

      if (attemptError) {
        console.error('Failed to load attempts:', attemptError)
        setErrorMessage('Failed to load your exam attempts.')
        setLoading(false)
        return
      }

      // Sort attempts by started_at in JavaScript (more reliable)
      const sortedAttemptRows = (attemptRows || []).sort((a, b) => {
        const aTime = a.started_at ? new Date(a.started_at).getTime() : 0
        const bTime = b.started_at ? new Date(b.started_at).getTime() : 0
        return aTime - bTime
      })

      // Group attempts by exam_id and track first completed attempt
      const byExam = {}
      for (const at of sortedAttemptRows) {
        if (!byExam[at.exam_id]) {
          byExam[at.exam_id] = {
            allAttempts: [],
            inProgressAttempt: null,
            firstCompletedAttempt: null,
            bestAttempt: null
          }
        }
        byExam[at.exam_id].allAttempts.push(at)
        
        // Track in-progress attempt (not submitted)
        if (!at.submitted_at) {
          byExam[at.exam_id].inProgressAttempt = at
        }
        
        // Track first completed attempt
        if (at.submitted_at && !byExam[at.exam_id].firstCompletedAttempt) {
          byExam[at.exam_id].firstCompletedAttempt = at
        }
        
        // Track best score (highest percentage)
        if (at.submitted_at) {
          const currentBest = byExam[at.exam_id].bestAttempt
          if (!currentBest || (at.percentage && at.percentage > (currentBest.percentage || 0))) {
            byExam[at.exam_id].bestAttempt = at
          }
        }
      }

      setExams(examRows || [])
      setAttemptsByExam(byExam)
      setLoading(false)
    }

    loadDashboard()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-black text-xl">
        Loading dashboard...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <DashboardHeader />

      <div className="container mx-auto px-6 py-12">

        {/* Greeting */}
        {profile && (
          <div className="bg-gray-50 text-black p-6 rounded-xl shadow-lg mb-8 border border-gray-200">
            <h2 className="text-2xl font-bold">
              Hi {profile.full_name?.split(' ')[0]}
            </h2>
          </div>
        )}

        <h1 className="text-3xl font-bold mb-6">Your Exams</h1>

        {errorMessage && (
          <p className="mb-4 text-red-600 text-lg font-semibold">{errorMessage}</p>
        )}

        {exams.length === 0 ? (
          <p className="text-lg">No exams are currently available.</p>
        ) : (
          <div className="bg-white text-black p-6 rounded-xl shadow-lg overflow-x-auto">
            <table className="min-w-[850px] w-full border-collapse">
              <thead>
                <tr className="border-b text-left text-sm text-gray-700">
                  <th className="py-3">Title</th>
                  <th className="py-3">Reference</th>
                  <th className="py-3">Type</th>
                  <th className="py-3">Duration</th>
                  <th className="py-3">Status</th>
                  <th className="py-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {exams.map((exam) => {
                  const attemptData = attemptsByExam[exam.id]
                  const hasInProgress = attemptData?.inProgressAttempt !== null
                  const hasCompleted = attemptData?.firstCompletedAttempt !== null

                  let status = 'Not Attempted'
                  let buttons = []

                  if (hasInProgress) {
                    status = 'In Progress'
                    buttons.push(
                      <button
                        key="continue"
                        onClick={() => router.push(`/exam-subsystem/${exam.id}/start`)}
                        className="px-4 py-2 rounded-lg font-semibold bg-black text-white hover:scale-105 transition-transform"
                      >
                        Continue Exam
                      </button>
                    )
                  } else if (hasCompleted) {
                    status = 'Completed'
                    buttons.push(
                      <button
                        key="review"
                        onClick={() => router.push(`/exam-subsystem/${exam.id}/review`)}
                        className="px-4 py-2 rounded-lg font-semibold bg-blue-600 text-white hover:scale-105 transition-transform"
                      >
                        Review Results
                      </button>
                    )
                    buttons.push(
                      <button
                        key="retake"
                        onClick={() => router.push(`/exam-subsystem/${exam.id}/retake`)}
                        className="px-4 py-2 rounded-lg font-semibold bg-green-600 text-white hover:scale-105 transition-transform"
                      >
                        Retake Exam
                      </button>
                    )
                  } else {
                    buttons.push(
                      <button
                        key="take"
                        onClick={() => router.push(`/exam-subsystem/${exam.id}/start`)}
                        className="px-4 py-2 rounded-lg font-semibold bg-black text-white hover:scale-105 transition-transform"
                      >
                        Take Exam
                      </button>
                    )
                  }

                  return (
                    <tr key={exam.id} className="border-b text-sm">
                      <td className="py-3">{exam.title}</td>
                      <td className="py-3">{exam.reference_code}</td>
                      <td className="py-3">{exam.exam_type}</td>
                      <td className="py-3">
                        {exam.duration_minutes || 60} mins
                      </td>
                      <td className="py-3">{status}</td>

                      <td className="py-3 text-center">
                        <div className="flex flex-col md:flex-row justify-center items-center gap-2">
                          {buttons}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

