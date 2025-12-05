'use client'
import { useRouter } from 'next/navigation'

export default function ExamCard({ exam }) {
  const router = useRouter()
  return (
    <div
      onClick={() => router.push(`/exam/${exam.id}`)}
      className="bg-white/10 backdrop-blur rounded-xl p-8 hover:bg-white/20 transition cursor-pointer"
    >
      <h4 className="text-2xl font-bold mb-3">{exam.title}</h4>
      <p className="opacity-90 mb-4">{exam.description || 'No description'}</p>
      <p className="text-sm">⏱ {exam.duration_minutes} minutes</p>
    </div>
  )
}
