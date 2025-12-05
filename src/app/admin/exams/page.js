// File: src/app/admin/exams/page.js
'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import AdminHeader from '@/components/AdminHeader'
import Link from 'next/link'

export default function ManageExamsPage() {
  const [exams, setExams] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadExams = async () => {
      const { data, error } = await supabase
        .from('exams')
        .select('*')
        .order('created_at', { ascending: false })

      if (data) setExams(data)
      setLoading(false)
    }

    loadExams()
  }, [])

  return (
    <div
      className="min-h-screen text-white"
      style={{ background: 'linear-gradient(135deg, #4b79a1 0%, #283e51 100%)' }}
    >
      <AdminHeader />

      <div className="container mx-auto px-6 py-12">

        <h1 className="text-3xl font-bold mb-6">Manage Exams</h1>

        <div className="bg-white text-black p-6 rounded-xl shadow-lg overflow-x-auto mb-10">
          <table className="min-w-[900px] w-full">
            <thead>
              <tr className="border-b">
                <th className="py-3">Title</th>
                <th className="py-3">Reference</th>
                <th className="py-3">Type</th>
                <th className="py-3">Plan</th>
                <th className="py-3">Published</th>
                <th className="py-3 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr><td className="py-4">Loading...</td></tr>
              ) : exams.length === 0 ? (
                <tr><td className="py-4">No exams found.</td></tr>
              ) : (
                exams.map(exam => (
                  <tr key={exam.id} className="border-b">
                    <td className="py-3">{exam.title}</td>
                    <td className="py-3">{exam.reference_code}</td>
                    <td className="py-3">{exam.exam_type}</td>
                    <td className="py-3">{exam.plan_type}</td>
                    <td className="py-3">{exam.is_published ? 'Yes' : 'No'}</td>
                    <td className="py-3 text-center">
                      <Link
                        href={`/admin-subsystem/exam_edit/${exam.id}`}
                        className="px-4 py-2 bg-black text-white rounded-lg hover:scale-105 transition-transform"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <Link
          href="/admin-subsystem/exam_create"
          className="px-6 py-4 bg-black text-white rounded-lg hover:scale-105 transition-transform block text-center max-w-xs"
        >
          Create New Exam
        </Link>

      </div>
    </div>
  )
}
