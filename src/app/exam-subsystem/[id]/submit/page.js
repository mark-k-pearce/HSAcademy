// File: src/app/exam-subsystem/[id]/submit/page.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function SubmitPage() {

  const router = useRouter()
  const params = useParams()
  const examId = params.id

  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  // Session-stored states
  const [answers, setAnswers] = useState({})
  const [flags, setFlags] = useState({})

  useEffect(() => {
    const loadData = async () => {
      setErrorMessage('')

      // Load questions for this exam
      const { data: qRows, error: qError } = await supabase
        .from('questions')
        .select('*')
        .eq('exam_id', examId)
        .order('order_index')

      if (qError) {
        console.error('Failed to load questions:', qError)
        setErrorMessage('Failed to load questions.')
        setLoading(false)
        return
      }

      setQuestions(qRows || [])

      // Load session-based answers/flags
      const storedAns = sessionStorage.getItem(`answers_${examId}`)
      const storedFl = sessionStorage.getItem(`flags_${examId}`)

      setAnswers(storedAns ? JSON.parse(storedAns) : {})
      setFlags(storedFl ? JSON.parse(storedFl) : {})

      setLoading(false)
    }

    loadData()
  }, [examId])

  // -----------------------
  // Derived counts
  // -----------------------
  const answeredCount = Object.keys(answers).length
  const flaggedCount = Object.keys(flags).filter(k => flags[k]).length

  const unansweredList = questions
    .filter(q => !answers[q.id])
    .map(q => q.order_index + 1)

  const flaggedList = questions
    .filter(q => flags[q.id])
    .map(q => q.order_index + 1)

  // -----------------------
  // Handle Review Button
  // -----------------------
  const goToQuestion = (qIndex) => {
    sessionStorage.setItem(`currentIndex_${examId}`, qIndex)
    router.push(`/exam-subsystem/${examId}/run`)
  }

  // -----------------------
  // Handle Final Submission
  // -----------------------
  const submitExam = async () => {
    setErrorMessage('')

    // Load user
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()
    if (sessionError || !session?.user) {
      router.replace('/login')
      return
    }

    const userId = session.user.id

    // Load attempt ID
    const { data: attempt, error: attemptError } = await supabase
      .from('exam_attempts')
      .select('*')
      .eq('exam_id', examId)
      .eq('student_id', userId)
      .single()

    if (attemptError || !attempt) {
      console.error('Attempt not found for submission:', attemptError)
      setErrorMessage('No attempt found.')
      return
    }

    // Build answers + scoring
    let totalPoints = 0
    let score = 0
    const answerRows = []

    for (const q of questions) {
      const selected = answers[q.id] || null
      const isCorrect = selected === q.correct_option
      const pts = q.points || 1

      totalPoints += pts
      if (isCorrect) score += pts

      answerRows.push({
        attempt_id: attempt.id,
        question_id: q.id,
        selected_option: selected,
        is_correct: isCorrect
      })
    }

    // Insert answers
    const { error: aError } = await supabase
      .from('student_answers')
      .insert(answerRows)

    if (aError) {
      console.error('Failed to save answers:', aError)
      setErrorMessage('Failed to save answers.')
      return
    }

    // Update attempt
    const percentage = totalPoints ? (score / totalPoints) * 100 : 0

    const { error: uError } = await supabase
      .from('exam_attempts')
      .update({
        score,
        total_points: totalPoints,
        percentage: Math.round(percentage * 100) / 100,
        submitted_at: new Date()
      })
      .eq('id', attempt.id)

    if (uError) {
      console.error('Failed to update attempt:', uError)
      setErrorMessage('Failed to finalise submission.')
      return
    }

    // Clear session state
    sessionStorage.removeItem(`answers_${examId}`)
    sessionStorage.removeItem(`flags_${examId}`)
    sessionStorage.removeItem(`currentIndex_${examId}`)

    router.replace(`/exam-subsystem/${examId}/complete`)
  }

  // -----------------------
  // UI
  // -----------------------
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-black text-xl">
        Loading review summary…
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-black">

      {/* Header */}
      <header className="h-16 border-b flex items-center justify-between px-8">
        <h1 className="text-xl font-semibold">Review Before Submitting</h1>
      </header>

      <main className="p-6 flex flex-col gap-4">

        {errorMessage && (
          <div className="text-red-600 font-semibold">{errorMessage}</div>
        )}

        {/* Summary */}
        <p className="text-base mt-2">
          Answered: <strong>{answeredCount}</strong> / {questions.length}
        </p>
        <p className="text-base">
          Flagged: <strong>{flaggedCount}</strong>
        </p>

        {/* Table */}
        <table className="w-full mt-4 border-collapse">
          <thead>
            <tr className="border-b text-left text-sm">
              <th className="py-2">Question</th>
              <th className="py-2">Flagged</th>
              <th className="py-2">Answered</th>
              <th className="py-2">Review</th>
            </tr>
          </thead>
          <tbody>
            {questions.map((q, idx) => {
              const qNum = q.order_index + 1
              const flagVal = flags[q.id] ? 'Yes' : '–'
              const ansVal = answers[q.id] ? 'Yes' : '–'

              return (
                <tr key={q.id} className="border-b text-sm">
                  <td className="py-2">{qNum}</td>
                  <td className="py-2">{flagVal}</td>
                  <td className="py-2">{ansVal}</td>

                  <td className="py-2">
                    <button
                      onClick={() => goToQuestion(idx)}
                      className="text-blue-600 hover:underline flex items-center gap-1"
                    >
                      🔍 <span>Review</span>
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>

        {/* Navigation */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={() => router.push(`/exam-subsystem/${examId}/run`)}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            Back to Questions
          </button>

          <button
            onClick={submitExam}
            className="px-4 py-2 bg-green-600 text-white rounded font-semibold"
          >
            Submit Exam
          </button>
        </div>

      </main>
    </div>
  )
}
