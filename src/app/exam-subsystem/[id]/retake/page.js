// File: src/app/exam-subsystem/[id]/retake/page.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function RetakeExamPage() {
  const router = useRouter()
  const params = useParams()
  const examId = params.id

  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const createRetakeAttempt = async () => {
      setErrorMessage('')
      setLoading(true)

      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      if (sessionError || !session?.user) {
        router.replace('/login')
        return
      }
      const userId = session.user.id

      // Calculate attempt_number: get max attempt_number and add 1
      const { data: existingAttempts } = await supabase
        .from('exam_attempts')
        .select('attempt_number')
        .eq('exam_id', examId)
        .eq('student_id', userId)
        .order('attempt_number', { ascending: false })
        .limit(1)

      let attemptNumber = 2 // Default to 2 if no attempts found (shouldn't happen for retake)
      if (existingAttempts && existingAttempts.length > 0) {
        attemptNumber = (existingAttempts[0].attempt_number || 1) + 1
      }

      // Create a new attempt for retake (preserves all previous attempts)
      const { error } = await supabase
        .from('exam_attempts')
        .insert({
          student_id: userId,
          exam_id: examId,
          started_at: new Date(),
          attempt_number: attemptNumber
        })

      if (error) {
        console.error('Failed to create retake attempt:', error)
        setErrorMessage('Failed to start retake. Please try again.')
        setLoading(false)
        return
      }

      // Redirect to instructions page
      router.replace(`/exam-subsystem/${examId}/instructions`)
    }

    if (examId) {
      createRetakeAttempt()
    }
  }, [examId, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-black text-xl">
        Preparing retake...
      </div>
    )
  }

  if (errorMessage) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-black">
        <div className="max-w-md w-full p-8 border rounded-lg shadow-lg text-center">
          <p className="text-red-600 mb-4">{errorMessage}</p>
          <button
            onClick={() => router.push('/student-subsystem')}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return null
}

