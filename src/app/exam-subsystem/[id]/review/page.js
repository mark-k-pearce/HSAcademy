// File: src/app/exam-subsystem/[id]/review/page.js
'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function ReviewExamPage() {
  const params = useParams()
  const router = useRouter()
  const examId = params.id

  const [loading, setLoading] = useState(true)
  const [examTitle, setExamTitle] = useState('')
  const [questions, setQuestions] = useState([])
  const [firstAttemptAnswers, setFirstAttemptAnswers] = useState({})
  const [latestAttemptAnswers, setLatestAttemptAnswers] = useState({})
  const [firstAttemptId, setFirstAttemptId] = useState(null)
  const [latestAttemptId, setLatestAttemptId] = useState(null)
  const [firstAttemptScore, setFirstAttemptScore] = useState(null)
  const [latestAttemptScore, setLatestAttemptScore] = useState(null)
  const [hasMultipleAttempts, setHasMultipleAttempts] = useState(false)

  useEffect(() => {
    const load = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session?.user) {
        router.replace('/login')
        return
      }

      const userId = session.user.id

      // Exam title
      const { data: examRow } = await supabase
        .from('exams')
        .select('title')
        .eq('id', examId)
        .single()

      if (examRow) setExamTitle(examRow.title)

      // Get all completed attempts
      const { data: allAttempts, error: attemptError } = await supabase
        .from('exam_attempts')
        .select('id, attempt_number, submitted_at, score, total_points, percentage')
        .eq('exam_id', examId)
        .eq('student_id', userId)
        .not('submitted_at', 'is', null)

      if (attemptError) {
        console.error('Failed to load attempts:', attemptError)
        setLoading(false)
        return
      }

      if (!allAttempts || allAttempts.length === 0) {
        console.error("No completed attempt found for review.")
        setLoading(false)
        return
      }

      // Sort attempts to find first and latest
      const sortedAttempts = allAttempts.sort((a, b) => {
        // If attempt_number exists and is different, sort by it
        if (a.attempt_number && b.attempt_number && a.attempt_number !== b.attempt_number) {
          return a.attempt_number - b.attempt_number
        }
        // Otherwise sort by submitted_at date
        const aDate = new Date(a.submitted_at).getTime()
        const bDate = new Date(b.submitted_at).getTime()
        return aDate - bDate
      })

      const firstAttempt = sortedAttempts[0]
      const latestAttempt = sortedAttempts[sortedAttempts.length - 1]
      const multipleAttempts = sortedAttempts.length > 1
      
      setFirstAttemptId(firstAttempt.id)
      setLatestAttemptId(latestAttempt.id)
      setFirstAttemptScore(firstAttempt)
      setLatestAttemptScore(latestAttempt)
      setHasMultipleAttempts(multipleAttempts)

      // Questions
      const { data: qRows } = await supabase
        .from('questions')
        .select('*')
        .eq('exam_id', examId)
        .order('order_index', { ascending: true })

      setQuestions(qRows || [])

      // Load answers for first attempt
      const { data: firstAnswersRows } = await supabase
        .from('student_answers')
        .select('question_id, selected_option')
        .eq('attempt_id', firstAttempt.id)

      const firstMap = {}
      firstAnswersRows?.forEach(r => {
        if (r.selected_option) firstMap[r.question_id] = r.selected_option
      })
      setFirstAttemptAnswers(firstMap)

      // Load answers for latest attempt only if there are multiple attempts
      if (multipleAttempts) {
        const { data: latestAnswersRows } = await supabase
          .from('student_answers')
          .select('question_id, selected_option')
          .eq('attempt_id', latestAttempt.id)

        const latestMap = {}
        latestAnswersRows?.forEach(r => {
          if (r.selected_option) latestMap[r.question_id] = r.selected_option
        })
        setLatestAttemptAnswers(latestMap)
      }

      setLoading(false)
    }

    load()
  }, [examId, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-black">
        Loading review…
      </div>
    )
  }

  const getText = (q, opt) => {
    switch (opt) {
      case 'A': return q.option_a
      case 'B': return q.option_b
      case 'C': return q.option_c
      case 'D': return q.option_d
      case 'E': return q.option_e
      default: return ''
    }
  }

  const CorrectIcon = () => (
    <span className="text-green-700 text-lg font-bold">✓</span>
  )

  const IncorrectIcon = () => (
    <span className="text-red-700 text-lg font-bold">✗</span>
  )

  // Render review table for an attempt
  const renderReviewTable = (answers, attemptScore, title) => {
    return (
      <div className="flex-1 flex flex-col">
        <div className="bg-gray-200 px-4 py-2 border-b">
          <h2 className="text-lg font-bold">{title}</h2>
          {attemptScore && attemptScore.submitted_at && (
            <p className="text-sm text-gray-700">
              Score: {attemptScore.score || 0} / {attemptScore.total_points || 0} 
              {attemptScore.percentage !== null && attemptScore.percentage !== undefined && 
                ` (${Math.round(attemptScore.percentage)}%)`}
            </p>
          )}
        </div>
        <div className="flex-1 overflow-y-auto">
          <table className="w-full text-sm border border-gray-300 bg-white">
            <thead className="bg-gray-200 text-gray-700 border-b border-gray-300 sticky top-0">
              <tr>
                <th className="px-3 py-2 text-left">Question</th>
                <th className="px-3 py-2 text-left">Correct Answer</th>
                <th className="px-3 py-2 text-left">Your Answer</th>
                <th className="px-3 py-2 text-left">Mark</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((q, idx) => {
                const yourAns = answers[q.id] || null
                const correct = q.correct_option
                const isCorrect = yourAns === correct

                return (
                  <tr key={q.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-3 py-2">
                      Question {idx + 1}
                    </td>
                    <td className="px-3 py-2 font-semibold text-sm">
                      {correct
                        ? `${correct}: ${getText(q, correct)}`
                        : '—'}
                    </td>
                    <td className={[
                        'px-3 py-2 font-semibold text-sm',
                        isCorrect ? 'text-green-700' : 'text-red-600'
                      ].join(' ')}
                    >
                      {yourAns
                        ? `${yourAns}: ${getText(q, yourAns)}`
                        : '—'}
                    </td>
                    <td className="px-3 py-2">
                      {isCorrect ? <CorrectIcon /> : <IncorrectIcon />}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">

      {/* HEADER */}
      <header
        className="h-16 flex items-center px-6 text-white"
        style={{ background: '#007C91' }}
      >
        <h1 className="text-xl font-semibold">
          Review
        </h1>
      </header>

      {/* BODY - Conditional Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: First Attempt */}
        <div className={`flex-1 flex flex-col ${hasMultipleAttempts ? 'border-r border-gray-300' : ''}`}>
          {renderReviewTable(firstAttemptAnswers, firstAttemptScore, "First Attempt")}
        </div>

        {/* Right: Latest Retake - Only show if multiple attempts */}
        {hasMultipleAttempts && (
          <div className="flex-1 flex flex-col">
            {renderReviewTable(
              latestAttemptAnswers, 
              latestAttemptScore, 
              "Latest Retake"
            )}
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer className="h-16 bg-gray-200 border-t flex items-center justify-end px-6">
        <button
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={() => router.push('/student-subsystem')}
        >
          Return to Dashboard
        </button>
      </footer>

    </div>
  )
}
