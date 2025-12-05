// File: src/app/exam-subsystem/[id]/start/page.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function StartExamPage() {
  const router = useRouter()
  const params = useParams()
  const examId = params.id

  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [exam, setExam] = useState(null)

  useEffect(() => {
    const loadExam = async () => {
      setErrorMessage('')

      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      if (sessionError || !session?.user) {
        router.replace('/login')
        return
      }
      const userId = session.user.id

      // Load exam metadata
      const { data: examRow, error: examError } = await supabase
        .from('exams')
        .select('*')
        .eq('id', examId)
        .single()

      if (examError || !examRow) {
        console.error('Failed to load exam:', examError)
        setErrorMessage('Failed to load exam.')
        setLoading(false)
        return
      }

      setExam(examRow)

      // Check for in-progress attempt (not submitted)
      const { data: inProgressAttempts } = await supabase
        .from('exam_attempts')
        .select('*')
        .eq('exam_id', examId)
        .eq('student_id', userId)
        .is('submitted_at', null)
        .order('started_at', { ascending: false })
        .limit(1)

      if (inProgressAttempts && inProgressAttempts.length > 0) {
        // Has in-progress attempt, go to instructions
        router.replace(`/exam-subsystem/${examId}/instructions`)
        return
      }

      setLoading(false)
    }

    if (examId) loadExam()
  }, [examId, router])

  const handleBegin = () => {
    // Redirect to instructions page - attempt will be created there
    router.replace(`/exam-subsystem/${examId}/instructions`)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-black text-2xl">
        Loading exam...
      </div>
    )
  }

  if (!exam) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-black text-2xl">
        Exam not found.
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      
      {/* NSW-STYLE HEADER */}
      <header className="h-16 border-b flex items-center justify-between px-8">
        
        {/* Left section: Timer placeholder */}
        <div className="flex items-baseline gap-2 text-xs">
          <span className="font-mono text-xl">-- : --</span>
          <div className="flex flex-col leading-tight text-[10px]">
            <span>Hours</span>
            <span>Mins</span>
          </div>
        </div>

        {/* Centre title */}
        <div className="text-lg font-semibold">Start Exam</div>

        {/* NSW Branding */}
        <div className="text-right text-xs font-semibold leading-tight">
          <div>NSW</div>
          <div>GOVERNMENT</div>
        </div>

      </header>

      {/* BODY */}
      <main className="flex-1 flex items-center justify-center px-6">
        
        <div className="max-w-xl w-full border rounded-lg px-8 py-6 shadow-sm">
          <h1 className="text-2xl font-semibold mb-4">{exam.title}</h1>

          <p className="mb-2"><strong>Reference:</strong> {exam.reference_code}</p>
          <p className="mb-2"><strong>Type:</strong> {exam.exam_type}</p>
          <p className="mb-2"><strong>Duration:</strong> {exam.duration_minutes || 60} minutes</p>

          {exam.description && (
            <p className="mt-4 mb-6 whitespace-pre-line text-sm leading-relaxed">
              {exam.description}
            </p>
          )}

          {errorMessage && (
            <p className="mb-4 text-red-600 text-sm">{errorMessage}</p>
          )}

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={() => router.replace('/student-subsystem')}
              className="px-4 py-2 border text-sm rounded"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleBegin}
              className="px-4 py-2 bg-[#113f7d] text-white text-sm rounded"
            >
              Begin Exam
            </button>
          </div>
        </div>

      </main>
    </div>
  )
}
