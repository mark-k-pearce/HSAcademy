// File: src/app/exam-subsystem/[id]/overview/page.js
'use client'

import { useParams, useRouter } from 'next/navigation'

export default function ExamOverviewPage() {
  const params = useParams()
  const router = useRouter()
  const examId = params.id

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-black">
      <div className="max-w-md w-full p-8 border rounded-lg shadow-lg text-center">
        <h1 className="text-2xl font-bold mb-4">Exam Overview</h1>
        <p className="text-lg mb-6">Placeholder for Exam Overview Page</p>
        <button
          onClick={() => router.back()}
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Go Back
        </button>
      </div>
    </div>
  )
}

