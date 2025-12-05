'use client'

import { useEffect } from 'react'

export default function ProfileForm({ form, setForm, onSubmit, saving, studentId, email }) {
  // Inject email into form on mount (if not already set)
  useEffect(() => {
    if (email && !form.email) {
      setForm(prev => ({ ...prev, email }))
    }
  }, [email, form.email, setForm])

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-900">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-10 max-w-md w-full">
        <h1 className="text-3xl font-bold text-white mb-2">Thank you for registering</h1>

        <p className="text-white/80 mb-8">
          Your email ID <span className="font-medium">{email}</span> has been registered successfully.
        </p>

        <p className="text-white/80 mb-8">
          Kindly complete your profile before proceeding
        </p>

        <div className="bg-white/20 rounded-lg p-4 mb-8">
          <p className="text-sm text-white/70">Your Unique Student ID:</p>
          <p className="text-2xl font-mono font-bold text-white tracking-wider">{studentId || 'Generating...'}</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          {/* Email Field (Read-only) */}
          <input
            type="email"
            value={form.email}
            readOnly
            placeholder="Email address"
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/50 border border-white/30 focus:outline-none"
            disabled
          />

          {/* Full Name */}
          <input
            type="text"
            placeholder="Full Name"
            required
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:border-white"
            value={form.full_name}
            onChange={e => setForm({ ...form, full_name: e.target.value })}
          />

          {/* Date of Birth */}
          <input
            type="date"
            required
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:border-white"
            value={form.date_of_birth}
            onChange={e => setForm({ ...form, date_of_birth: e.target.value })}
          />

          {/* School */}
          <input
            type="text"
            placeholder="School Name"
            required
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:border-white"
            value={form.school}
            onChange={e => setForm({ ...form, school: e.target.value })}
          />

          {/* Grade */}
          <input
            type="text"
            placeholder="Grade (e.g. Grade 10)"
            required
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/50 border border-white/30 focus:outline-none focus:border-white"
            value={form.grade}
            onChange={e => setForm({ ...form, grade: e.target.value })}
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-white text-purple-900 font-bold py-4 rounded-lg hover:bg-gray-100 transition text-lg"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save & Continue to Exams'}
          </button>
        </form>
      </div>
    </div>
  )
}
