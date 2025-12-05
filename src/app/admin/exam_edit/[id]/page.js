// File: src/app/admin/exam_edit/[id]/page.js
'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import AdminHeader from '@/components/AdminHeader'
import Link from 'next/link'

export default function EditExamPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const [exam, setExam] = useState({
    title: '',
    reference_code: '',
    exam_type: '',
    plan_type: '',
    description: '',
    is_published: false,
    duration_minutes: 60,
    passing_score: null
  })

  // -------------------------
  // LOAD EXAM
  // -------------------------
  useEffect(() => {
    const loadExam = async () => {
      const { data, error } = await supabase
        .from('exams')
        .select('*')
        .eq('id', id)
        .single()

      if (error || !data) {
        setErrorMessage('Failed to load exam.')
        setLoading(false)
        return
      }

      setExam(data)
      setLoading(false)
    }

    loadExam()
  }, [id])

  // -------------------------
  // SAVE EXAM
  // -------------------------
  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setErrorMessage('')
    setSuccessMessage('')

    const updates = {
      title: exam.title,
      reference_code: exam.reference_code,
      exam_type: exam.exam_type,
      plan_type: exam.plan_type,
      description: exam.description,
      is_published: exam.is_published,
      duration_minutes: exam.duration_minutes,
      passing_score: exam.passing_score
    }

    const { error } = await supabase
      .from('exams')
      .update(updates)
      .eq('id', id)

    setSaving(false)

    if (error) {
      console.error('Failed to save exam:', error)
      setErrorMessage(error.message || 'Failed to save exam.')
      return
    }

    setSuccessMessage('Exam updated successfully!')
  }

  // -------------------------
  // LOADING SCREEN
  // -------------------------
  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-white text-2xl"
        style={{ background: 'linear-gradient(135deg, #4b79a1 0%, #283e51 100%)' }}
      >
        Loading Exam...
      </div>
    )
  }

  // -------------------------
  // MAIN UI
  // -------------------------
  return (
    <div
      className="min-h-screen text-white"
      style={{ background: 'linear-gradient(135deg, #4b79a1 0%, #283e51 100%)' }}
    >
      <AdminHeader />

      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-8">Edit Exam</h1>

        {errorMessage && <p className="mb-4 text-red-300 text-lg">{errorMessage}</p>}
        {successMessage && <p className="mb-4 text-green-300 text-lg">{successMessage}</p>}

        <form
          onSubmit={handleSave}
          className="bg-white text-black rounded-xl shadow-lg p-6 max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* TITLE */}
          <div>
            <label className="block mb-2 font-semibold">Exam Title</label>
            <input
              type="text"
              value={exam.title || ''}
              onChange={(e) => setExam({ ...exam, title: e.target.value })}
              className="w-full p-3 rounded-lg bg-gray-100"
            />
          </div>

          {/* REFERENCE CODE */}
          <div>
            <label className="block mb-2 font-semibold">Reference Code</label>
            <input
              type="text"
              value={exam.reference_code || ''}
              onChange={(e) => setExam({ ...exam, reference_code: e.target.value })}
              className="w-full p-3 rounded-lg bg-gray-100"
            />
          </div>

          {/* EXAM TYPE */}
          <div>
            <label className="block mb-2 font-semibold">Exam Type</label>
            <input
              type="text"
              value={exam.exam_type || ''}
              onChange={(e) => setExam({ ...exam, exam_type: e.target.value })}
              className="w-full p-3 rounded-lg bg-gray-100"
            />
          </div>

          {/* PLAN TYPE */}
          <div>
            <label className="block mb-2 font-semibold">Plan Type</label>
            <input
              type="text"
              value={exam.plan_type || ''}
              onChange={(e) => setExam({ ...exam, plan_type: e.target.value })}
              className="w-full p-3 rounded-lg bg-gray-100"
            />
          </div>

          {/* DESCRIPTION */}
          <div className="md:col-span-2">
            <label className="block mb-2 font-semibold">Description</label>
            <textarea
              rows="3"
              value={exam.description || ''}
              onChange={(e) => setExam({ ...exam, description: e.target.value })}
              className="w-full p-3 rounded-lg bg-gray-100"
            />
          </div>

          {/* PUBLISHED (Dropdown) */}
          <div>
            <label className="block mb-2 font-semibold">Published Status</label>
            <select
              value={exam.is_published ? 'true' : 'false'}
              onChange={(e) =>
                setExam({ ...exam, is_published: e.target.value === 'true' })
              }
              className="w-full p-3 rounded-lg bg-gray-100"
            >
              <option value="false">Unpublished</option>
              <option value="true">Published</option>
            </select>
          </div>

          {/* DURATION */}
          <div>
            <label className="block mb-2 font-semibold">Duration (minutes)</label>
            <input
              type="number"
              value={exam.duration_minutes || 60}
              onChange={(e) =>
                setExam({ ...exam, duration_minutes: Number(e.target.value) })
              }
              className="w-full p-3 rounded-lg bg-gray-100"
            />
          </div>

          {/* PASSING SCORE */}
          <div>
            <label className="block mb-2 font-semibold">Passing Score (optional)</label>
            <input
              type="number"
              value={exam.passing_score || ''}
              onChange={(e) =>
                setExam({
                  ...exam,
                  passing_score: e.target.value ? Number(e.target.value) : null
                })
              }
              className="w-full p-3 rounded-lg bg-gray-100"
            />
          </div>

          {/* BUTTONS */}
          <div className="col-span-1 md:col-span-2 flex flex-col md:flex-row gap-4 mt-4">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-3 bg-black text-white font-semibold rounded-lg hover:scale-105 transition-transform"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>

            <Link
              href={`/admin-subsystem/exam_questions/${id}`}
              className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-lg text-center hover:scale-105 transition-transform"
            >
              Edit Questions
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
