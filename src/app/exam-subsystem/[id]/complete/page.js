// File: src/app/exam-subsystem/[id]/complete/page.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function ExamCompletePage() {

  const router = useRouter()
  const params = useParams()
  const examId = params.id

  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [examTitle, setExamTitle] = useState('')
  const [score, setScore] = useState(null)
  const [totalPoints, setTotalPoints] = useState(null)
  const [percentage, setPercentage] = useState(null)

  // ------------------------------------------------------
  // CLEAR SESSION STORAGE IMMEDIATELY ON PAGE LOAD
  // ------------------------------------------------------
  const clearExamSessionState = () => {
    sessionStorage.removeItem(`answers_${examId}`)
    sessionStorage.removeItem(`flags_${examId}`)
    sessionStorage.removeItem(`currentIndex_${examId}`)
  }

  useEffect(() => {
    clearExamSessionState()

    const loadResult = async () => {
      setErrorMessage('')

      // Validate session
      const { data: { session }, error: sessErr } = await supabase.auth.getSession()
      if (sessErr || !session?.user) {
        router.replace('/login')
        return
      }
      const userId = session.user.id

      // Load exam for title
      const { data: examRow, error: examErr } = await supabase
        .from('exams')
        .select('title')
        .eq('id', examId)
        .single()

      if (!examErr && examRow) {
        setExamTitle(examRow.title)
      }

      // Load attempt result
      const { data: attempt, error: attemptErr } = await supabase
        .from('exam_attempts')
        .select('score, total_points, percentage, submitted_at')
        .eq('exam_id', examId)
        .eq('student_id', userId)
        .single()

      if (attemptErr || !attempt) {
        console.error('Failed to load attempt:', attemptErr)
        setErrorMessage('Failed to load exam result.')
        setLoading(false)
        return
      }

      if (!attempt.submitted_at) {
        router.replace(`/exam-subsystem/${examId}/run`)
        return
      }

      setScore(attempt.score)
      setTotalPoints(attempt.total_points)
      setPercentage(attempt.percentage)

      clearExamSessionState()
      setLoading(false)
    }

    if (examId) loadResult()
  }, [examId, router])

  // ------------------------------------------------------
  // RENDER
  // ------------------------------------------------------
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-black text-xl">
        Finalizing exam…
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">

      {/* Header */}
      <header className="h-16 border-b flex items-center px-8">
        <h1 className="text-xl font-semibold">Exam Complete</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8 flex flex-col items-center">

        {examTitle && (
          <div className="text-2xl font-medium mb-6">{examTitle}</div>
        )}

        {errorMessage ? (
          <div className="text-red-600 text-lg">{errorMessage}</div>
        ) : (
          <div className="text-center">
            <div className="text-lg mb-2">Your Score:</div>

            <div className="text-4xl font-bold mb-4">
              {score} / {totalPoints}
              {percentage !== null && (
                <span className="text-xl text-gray-600 ml-2">({percentage}%)</span>
              )}
            </div>

            <div className="text-gray-700">
              Thank you for completing the exam.
            </div>
          </div>
        )}

        <button
          onClick={() => router.replace('/student-subsystem')}
          className="mt-10 px-6 py-3 bg-black text-white rounded text-lg"
        >
          Return to Dashboard
        </button>
      </main>
    </div>
  )
}
