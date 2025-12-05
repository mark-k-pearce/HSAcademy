// File: src/app/admin/exam_create/page.js
'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import AdminHeader from '@/components/AdminHeader'

export default function CreateExamPage() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [duration, setDuration] = useState(60)
  const [passingScore, setPassingScore] = useState(70)
  const [referenceCode, setReferenceCode] = useState('')
  const [examType, setExamType] = useState('')
  const [planType, setPlanType] = useState('')
  const [isPublished, setIsPublished] = useState(false)

  // Load existing exams (for reference)
  const [existing, setExisting] = useState([])

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.from('exams').select('*')
      if (data) setExisting(data)
    }
    load()
  }, [])

  // ============================================
  // SAVE EXAM WITH ENTERPRISE-GRADE ERROR HANDLING
  // ============================================

  const saveExam = async (e) => {
    e.preventDefault()

    const { data: auth } = await supabase.auth.getSession()
    const userId = auth?.session?.user?.id

    const { error } = await supabase.from('exams').insert([
      {
        title,
        description,
        duration_minutes: duration,
        passing_score: passingScore,
        reference_code: referenceCode,
        exam_type: examType,
        plan_type: planType,
        is_published: isPublished,
        created_by: userId
      }
    ])

    if (error) {
      const encoded = encodeURIComponent(error.message)
      window.location.href = `/admin-subsystem/error?message=${encoded}`
      return
    }

    window.location.href = '/admin-subsystem/success'
  }

  // ============================================

  return (
    <div
      className="min-h-screen text-white"
      style={{ background: 'linear-gradient(135deg, #4b79a1 0%, #283e51 100%)' }}
    >
      <AdminHeader />

      <div className="container mx-auto px-6 py-12 max-w-4xl">

        <h1 className="text-3xl font-bold mb-6">Create New Exam</h1>

        <form
          onSubmit={saveExam}
          className="bg-white text-black rounded-xl p-6 shadow-lg"
        >

          {/* TWO-COLUMN GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Left Column */}
            <div className="space-y-6">

              <div>
                <label className="font-semibold">Title *</label>
                <input
                  className="w-full mt-1 bg-gray-100 p-3 rounded-lg"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="font-semibold">Reference Code *</label>
                <input
                  className="w-full mt-1 bg-gray-100 p-3 rounded-lg"
                  value={referenceCode}
                  onChange={e => setReferenceCode(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="font-semibold">Exam Type *</label>
                <input
                  className="w-full mt-1 bg-gray-100 p-3 rounded-lg"
                  value={examType}
                  onChange={e => setExamType(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="font-semibold">Plan Type *</label>
                <input
                  className="w-full mt-1 bg-gray-100 p-3 rounded-lg"
                  value={planType}
                  onChange={e => setPlanType(e.target.value)}
                  required
                />
              </div>

            </div>

            {/* Right Column */}
            <div className="space-y-6">

              <div>
                <label className="font-semibold">Duration (minutes)</label>
                <input
                  type="number"
                  className="w-full mt-1 bg-gray-100 p-3 rounded-lg"
                  value={duration}
                  onChange={e => setDuration(e.target.value)}
                />
              </div>

              <div>
                <label className="font-semibold">Passing Score</label>
                <input
                  type="number"
                  className="w-full mt-1 bg-gray-100 p-3 rounded-lg"
                  value={passingScore}
                  onChange={e => setPassingScore(e.target.value)}
                />
              </div>

              <div className="flex items-center space-x-2 mt-8">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={e => setIsPublished(e.target.checked)}
                />
                <label className="font-semibold">Published</label>
              </div>

            </div>
          </div>

          {/* Full width section: Description */}
          <div className="mt-8">
            <label className="font-semibold">Description</label>
            <textarea
              className="w-full mt-1 bg-gray-100 p-3 rounded-lg"
              rows={4}
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full mt-8 p-3 bg-black text-white rounded-lg hover:scale-105 transition-transform"
          >
            Save Exam
          </button>

        </form>

      </div>
    </div>
  )
}
