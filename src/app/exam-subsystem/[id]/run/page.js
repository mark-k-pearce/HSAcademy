// File: src/app/exam-subsystem/[id]/run/page.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams, useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function RunExamPage() {
  const router = useRouter()
  const params = useParams()
  const searchParams = useSearchParams()
  const examId = params.id

  const [loading, setLoading] = useState(true)
  const [examTitle, setExamTitle] = useState('')
  const [examType, setExamType] = useState('')
  const [referenceCode, setReferenceCode] = useState('')
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [flags, setFlags] = useState({})
  const [attemptId, setAttemptId] = useState(null)
  const [timeRemaining, setTimeRemaining] = useState(0) // in seconds

  useEffect(() => {
    const init = async () => {
      const { data: { session }, error: sessionErr } = await supabase.auth.getSession()
      if (sessionErr || !session?.user) {
        router.replace('/login')
        return
      }

      const userId = session.user.id

      // Load exam meta
      const { data: examRow } = await supabase
        .from('exams')
        .select('title, exam_type, reference_code, duration_minutes')
        .eq('id', examId)
        .single()

      const durationMinutes = examRow?.duration_minutes || 60

      if (examRow) {
        setExamTitle(examRow.title || 'Exam')
        setExamType(examRow.exam_type || '')
        setReferenceCode(examRow.reference_code || '')
      }

      // Load questions
      const { data: qRows } = await supabase
        .from('questions')
        .select('*')
        .eq('exam_id', examId)
        .order('order_index', { ascending: true })

      setQuestions(qRows || [])

      // Find or create in-progress attempt (not submitted)
      let attempt
      let startedAt = null
      const { data: attemptRows } = await supabase
        .from('exam_attempts')
        .select('id, started_at')
        .eq('exam_id', examId)
        .eq('student_id', userId)
        .is('submitted_at', null)
        .order('started_at', { ascending: false })
        .limit(1)

      if (attemptRows && attemptRows.length > 0) {
        // Use existing in-progress attempt
        attempt = attemptRows[0].id
        startedAt = attemptRows[0].started_at
      } else {
        // Determine attempt_number
        const { data: existingAttemptsForNumber } = await supabase
          .from('exam_attempts')
          .select('attempt_number')
          .eq('exam_id', examId)
          .eq('student_id', userId)
          .order('attempt_number', { ascending: false })
          .limit(1)

        let attemptNumber = 1
        if (existingAttemptsForNumber && existingAttemptsForNumber.length > 0) {
          attemptNumber = (existingAttemptsForNumber[0].attempt_number || 1) + 1
        }

        // Create new attempt
        const now = new Date()
        const { data: inserted, error: insertErr } = await supabase
          .from('exam_attempts')
          .insert({
            exam_id: examId,
            student_id: userId,
            started_at: now.toISOString(),
            attempt_number: attemptNumber
          })
          .select('id, started_at')
          .single()

        if (insertErr) {
          console.error(insertErr)
        } else {
          attempt = inserted.id
          startedAt = inserted.started_at
        }
      }

      setAttemptId(attempt)

      // Calculate initial time remaining
      if (startedAt) {
        const startTime = new Date(startedAt).getTime()
        const now = new Date().getTime()
        const elapsedSeconds = Math.floor((now - startTime) / 1000)
        const totalSeconds = durationMinutes * 60
        const remaining = Math.max(0, totalSeconds - elapsedSeconds)
        setTimeRemaining(remaining)
      } else {
        setTimeRemaining(durationMinutes * 60)
      }

      // Load student answers (DB)
      if (attempt) {
        const { data: saRows } = await supabase
          .from('student_answers')
          .select('question_id, selected_option, is_flagged')
          .eq('attempt_id', attempt)

        const aMap = {}
        const fMap = {}

        saRows?.forEach(r => {
          if (r.selected_option) aMap[r.question_id] = r.selected_option
          if (typeof r.is_flagged === 'boolean') fMap[r.question_id] = r.is_flagged
        })

        setAnswers(aMap)
        setFlags(fMap)
      }

      // Index from sessionStorage OR from ?go=
      const goto = searchParams.get('go')
      if (goto !== null) {
        setCurrent(Number(goto))
      } else {
        const savedIndex = sessionStorage.getItem(`index_${examId}`)
        if (savedIndex !== null) setCurrent(Number(savedIndex))
      }

      setLoading(false)
    }

    init()
  }, [examId, router, searchParams])

  // Persist local index
  useEffect(() => {
    sessionStorage.setItem(`index_${examId}`, current)
  }, [current, examId])

  // Timer countdown
  useEffect(() => {
    if (loading) return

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

  // Format time as MM:SS
  const formatTime = (seconds) => {
    if (seconds <= 0) return '00:00'
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // DB persist
  const persistAnswer = async (questionId, selected, flagged) => {
    if (!attemptId) return

    const { data: existing } = await supabase
      .from('student_answers')
      .select('id')
      .eq('attempt_id', attemptId)
      .eq('question_id', questionId)
      .limit(1)

    if (existing?.length > 0) {
      await supabase
        .from('student_answers')
        .update({
          selected_option: selected,
          is_flagged: flagged
        })
        .eq('id', existing[0].id)
    } else {
      await supabase
        .from('student_answers')
        .insert({
          attempt_id: attemptId,
          question_id: questionId,
          selected_option: selected,
          is_flagged: flagged
        })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-black">
        Loading exam…
      </div>
    )
  }

  if (!questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center text-black">
        No questions found.
      </div>
    )
  }

  const q = questions[current]
  const total = questions.length
  const selected = answers[q.id] || null
  const isFlagged = !!flags[q.id]
  const answeredCount = Object.keys(answers).length

  const handleSelect = (val) => {
    setAnswers(prev => ({ ...prev, [q.id]: val }))
    persistAnswer(q.id, val, isFlagged)
  }

  const toggleFlag = () => {
    const newFlag = !isFlagged
    setFlags(prev => ({ ...prev, [q.id]: newFlag }))
    persistAnswer(q.id, selected, newFlag)
  }

  const goNext = () => {
    persistAnswer(q.id, selected, isFlagged)
    if (current < total - 1) setCurrent(current + 1)
  }

  const goPrev = () => {
    persistAnswer(q.id, selected, isFlagged)
    if (current === 0) {
      router.push(`/exam-subsystem/${examId}/instructions`)
    } else if (current > 0) {
      setCurrent(current - 1)
    }
  }

  const goReviewSubmit = async () => {
    await persistAnswer(q.id, selected, isFlagged)
    router.push(`/exam-subsystem/${examId}/submit`)
  }

  // UI components
  const Radio = ({ checked }) => (
    <div
      className={[
        'w-5 h-5 rounded-full border-2 flex items-center justify-center',
        checked ? 'border-blue-600' : 'border-gray-400'
      ].join(' ')}
    >
      {checked && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
    </div>
  )

  const OptionBlock = ({ value, label }) => {
    if (!label) return null
    const checked = selected === value

    return (
      <button
        type="button"
        onClick={() => handleSelect(value)}
        className={[
          'w-full text-left flex items-center gap-4 px-4 py-5',
          'bg-white border border-gray-300 rounded-md shadow-sm hover:shadow',
          checked ? 'border-blue-600 shadow-md' : ''
        ].join(' ')}
      >
        <Radio checked={checked} />
        <span className="text-[15px]">{label}</span>
      </button>
    )
  }

  const renderStem = () => (
    <div className="space-y-4">
      {q.question_text && (
        <p className="text-xl leading-relaxed whitespace-pre-wrap">
          {q.question_text}
        </p>
      )}

      {q.question_image_url && (
        <div className="mt-2">
          <img
            src={q.question_image_url}
            className="max-w-full rounded-md border border-gray-300"
            alt=""
          />
        </div>
      )}
    </div>
  )

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-100">
      {/* HEADER */}
      <header
        className="h-16 flex items-center justify-between px-6 text-white"
        style={{ background: '#007C91' }}
      >
        <div className="flex-1 text-left text-sm">
          <div className="font-bold">Time Remaining</div>
          <div className="text-xl font-mono">{formatTime(timeRemaining)}</div>
        </div>
        <div className="flex-1 text-center">
          <div className="text-2xl font-semibold flex items-center justify-center gap-2">
            Question {current + 1} of {total}
            <button
              onClick={() => router.push(`/exam-subsystem/${examId}/overview`)}
              className="p-1.5 hover:bg-white/20 rounded transition-colors"
              title="Exam Overview"
            >
              <div className="w-8 h-6 grid grid-cols-4 gap-0.5">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-sm"></div>
                ))}
              </div>
            </button>
          </div>
        </div>
        <div className="flex-1 text-right text-base">
          <div className="font-semibold">{examType}</div>
          <div>{referenceCode}</div>
        </div>
      </header>

      {/* MAIN */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT: Stem */}
        <div className="flex-1 bg-white border-r border-gray-300">
          <div
            className="overflow-y-auto px-8 py-6"
            style={{ height: 'calc(100vh - 8rem)' }}
          >
            {renderStem()}
          </div>
        </div>

        {/* RIGHT: Options */}
        <div className="w-[32%] bg-white border-l border-gray-300 p-6 flex flex-col">
            <div className="mb-3 text-xl text-gray-700">
              Select one answer:
            </div>

          <div
            className="space-y-4 overflow-y-auto"
            style={{ height: 'calc(100vh - 11rem)' }}
          >
                   <OptionBlock value="A" label={q.option_a} />
                   <OptionBlock value="B" label={q.option_b} />
                   <OptionBlock value="C" label={q.option_c} />
                   <OptionBlock value="D" label={q.option_d} />
                   <OptionBlock value="E" label={q.option_e} />
          </div>

          <div className="mt-auto pt-3 text-xs text-gray-500 border-t">
            Question {current + 1} of {total}<br />
            Answered: {answeredCount} / {total}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="h-16 bg-gray-200 border-t flex items-center justify-between px-6 text-sm">
        <button
          onClick={goPrev}
          className="px-4 py-2 rounded text-lg font-bold flex items-center gap-2 text-white hover:opacity-90"
          style={{ backgroundColor: '#113f7d' }}
        >
          <svg
            className="w-4 h-4"
            fill="currentColor"
            viewBox="0 0 12 12"
          >
            <path d="M8 2 L4 6 L8 10 Z" />
          </svg>
          Back
        </button>

        <button
          onClick={toggleFlag}
          className={[
            'px-4 py-2 rounded text-lg font-bold hover:opacity-90 flex items-center gap-2',
            isFlagged ? 'text-orange-500' : 'text-white'
          ].join(' ')}
          style={{ backgroundColor: '#113f7d' }}
        >
          {isFlagged ? 'Unflag' : 'Flag'}
          {isFlagged && (
            <span className="text-xl">🚩</span>
          )}
        </button>

        {current === total - 1 ? (
          <button
            onClick={goReviewSubmit}
            className="px-6 py-2 rounded text-lg font-bold text-white hover:opacity-90 flex items-center gap-2"
            style={{ backgroundColor: '#113f7d' }}
          >
            Finish
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 12 12"
            >
              <path d="M4 2 L10 6 L4 10 Z" />
            </svg>
          </button>
        ) : (
          <button
            onClick={goNext}
            className="px-4 py-2 rounded text-lg font-bold text-white hover:opacity-90 flex items-center gap-2"
            style={{ backgroundColor: '#113f7d' }}
          >
            Next
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 12 12"
            >
              <path d="M4 2 L10 6 L4 10 Z" />
            </svg>
          </button>
        )}
      </footer>
    </div>
  )
}
