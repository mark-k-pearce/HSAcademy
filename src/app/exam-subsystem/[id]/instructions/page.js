// File: src/app/exam-subsystem/[id]/instructions/page.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function ExamInstructionsPage() {
  const router = useRouter()
  const params = useParams()
  const examId = params.id

  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [exam, setExam] = useState(null)
  const [questions, setQuestions] = useState([])
  const [timeRemaining, setTimeRemaining] = useState(0) // in seconds
  const [attemptNumber, setAttemptNumber] = useState(1) // Track current attempt number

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

      // Load questions count
      const { data: qRows, error: qError } = await supabase
        .from('questions')
        .select('id')
        .eq('exam_id', examId)

      if (!qError) {
        setQuestions(qRows || [])
      }

      // Check for in-progress attempts (not submitted)
      const { data: inProgressAttempts, error: attemptError } = await supabase
        .from('exam_attempts')
        .select('*')
        .eq('exam_id', examId)
        .eq('student_id', userId)
        .is('submitted_at', null)
        .order('started_at', { ascending: false })
        .limit(1)

      let currentAttemptNumber = 1

      if (!attemptError && inProgressAttempts && inProgressAttempts.length > 0) {
        // Already has an in-progress attempt, use it
        const attempt = inProgressAttempts[0]
        currentAttemptNumber = attempt.attempt_number || 1
        const durationMinutes = examRow.duration_minutes || 60
        if (attempt.started_at) {
          const startTime = new Date(attempt.started_at).getTime()
          const now = new Date().getTime()
          const elapsedSeconds = Math.floor((now - startTime) / 1000)
          const totalSeconds = durationMinutes * 60
          const remaining = Math.max(0, totalSeconds - elapsedSeconds)
          setTimeRemaining(remaining)
        } else {
          setTimeRemaining(durationMinutes * 60)
        }
      } else {
        // No in-progress attempt - determine the next attempt number
        const { data: allAttempts } = await supabase
          .from('exam_attempts')
          .select('attempt_number')
          .eq('exam_id', examId)
          .eq('student_id', userId)
          .order('attempt_number', { ascending: false })
          .limit(1)

        if (allAttempts && allAttempts.length > 0) {
          currentAttemptNumber = (allAttempts[0].attempt_number || 0) + 1
        } else {
          currentAttemptNumber = 1
        }

        // New attempt - set initial time
        const durationMinutes = examRow.duration_minutes || 60
        setTimeRemaining(durationMinutes * 60)
      }

      setAttemptNumber(currentAttemptNumber)

      setLoading(false)
    }

    if (examId) loadExam()
  }, [examId, router])

  // Timer countdown for instructions page
  useEffect(() => {
    if (loading || timeRemaining <= 0) return

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [loading])

  // Format time as HH:MM (hours:minutes)
  const formatTime = (seconds) => {
    if (seconds <= 0) return { hours: '00', minutes: '00' }
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    return {
      hours: hours.toString().padStart(2, '0'),
      minutes: mins.toString().padStart(2, '0')
    }
  }

  const handleBegin = async () => {
    setErrorMessage('')

    const { data: { session }, error: sessionError } = await supabase.auth.getSession()
    if (sessionError || !session?.user) {
      router.replace('/login')
      return
    }
    const userId = session.user.id

    // Check for existing in-progress attempt
    const { data: existingAttempts } = await supabase
      .from('exam_attempts')
      .select('id')
      .eq('exam_id', examId)
      .eq('student_id', userId)
      .is('submitted_at', null)
      .limit(1)

    if (!existingAttempts || existingAttempts.length === 0) {
      // Check if any attempts exist at all (to determine if this is first attempt)
      const { data: allAttempts } = await supabase
        .from('exam_attempts')
        .select('attempt_number')
        .eq('exam_id', examId)
        .eq('student_id', userId)
        .order('attempt_number', { ascending: false })
        .limit(1)

      let attemptNumber = 1 // Default to first attempt
      if (allAttempts && allAttempts.length > 0) {
        // Attempts exist, but all are submitted, so this is a new first attempt
        // This shouldn't happen normally (should go through retake page), but handle it
        attemptNumber = 1
      }

      // Create new attempt record (first attempt)
      const { error } = await supabase
        .from('exam_attempts')
        .insert({
          student_id: userId,
          exam_id: examId,
          started_at: new Date(),
          attempt_number: attemptNumber
        })

      if (error) {
        console.error('Failed to start exam:', error)
        setErrorMessage('Failed to start exam.')
        return
      }
    }

    router.replace(`/exam-subsystem/${examId}/run`)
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

  const questionCount = questions.length
  const durationMinutes = exam.duration_minutes || 60
  const timeDisplay = formatTime(timeRemaining)

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white text-black">
      {/* HEADER */}
      <header
        className="h-16 flex items-center justify-between px-6 text-white"
        style={{ background: '#007C91' }}
      >
        <div className="flex-1 text-left text-sm">
          <div className="font-bold">Time Remaining</div>
          <div className="flex items-baseline gap-1">
            <div className="flex flex-col items-center">
              <span className="font-mono text-xl">{timeDisplay.hours}</span>
              <span className="font-mono text-base leading-tight">Hours</span>
            </div>
            <span className="font-mono text-xl">:</span>
            <div className="flex flex-col items-center">
              <span className="font-mono text-xl">{timeDisplay.minutes}</span>
              <span className="font-mono text-base leading-tight">Mins</span>
            </div>
          </div>
        </div>
        <div className="flex-1 text-center">
          <div className="text-2xl font-semibold">
            Instructions
          </div>
        </div>
        <div className="flex-1 text-right text-base">
          <div className="font-semibold">{exam.exam_type}</div>
          <div>{exam.reference_code}</div>
        </div>
      </header>

      {/* BODY */}
      <main className="flex-1 overflow-y-auto px-8 py-8">
        <div className="max-w-3xl text-left">
          {/* Fixed First Line */}
          <h1 className="text-3xl font-bold mb-2">Selective High School Placement Practice Test</h1>

          {/* Exam Title */}
          <h2 className="text-2xl font-bold mb-8">{exam.title}</h2>

          {/* Instructions Header */}
          <h3 className="text-xl font-bold mb-4">INSTRUCTIONS</h3>

          {/* Instructions Text */}
          <div className="space-y-4 text-base leading-relaxed text-left">
            <p className="font-bold">Please read these instructions carefully.</p>

            <p>
              You have <strong>{durationMinutes} minutes</strong> to complete <strong>{questionCount} questions</strong> in this test.
            </p>

            <p>
              For each question there are <strong>five possible answers</strong>. Choose the <strong>one</strong> correct answer.
            </p>

            <p>
              You will <strong>not</strong> lose marks for incorrect answers, so you should attempt <strong>all</strong> questions.
            </p>

            <p>
              Calculators and dictionaries are <strong>not</strong> allowed.
            </p>

            <p>
              <strong>
                {attemptNumber === 1 
                  ? 'This is your first attempt.' 
                  : `This is attempt number ${attemptNumber}.`}
              </strong>
            </p>
          </div>

          {errorMessage && (
            <p className="mt-4 text-red-600 text-center">{errorMessage}</p>
          )}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="h-16 bg-gray-200 border-t flex items-center justify-between px-6 text-sm">
        <div></div>
        <div></div>
        <button
          onClick={handleBegin}
          className="px-6 py-2 rounded text-lg font-bold text-white hover:opacity-90 flex items-center gap-2"
          style={{ backgroundColor: '#113f7d' }}
        >
          Begin Test
          <svg
            className="w-4 h-4"
            fill="currentColor"
            viewBox="0 0 12 12"
          >
            <path d="M4 2 L10 6 L4 10 Z" />
          </svg>
        </button>
      </footer>
    </div>
  )
}

