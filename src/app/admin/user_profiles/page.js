// File: src/app/admin/user_profiles/page.js
'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import AdminHeader from '@/components/AdminHeader'
import Link from 'next/link'

export default function AdminUserProfilesPage() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProfiles = async () => {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('id, full_name, email, grade, school, student_id, role')
        .order('full_name', { ascending: true })

      if (!error && data) {
        setStudents(data.filter(s => s.role === 'student'))
      }

      setLoading(false)
    }

    loadProfiles()
  }, [])

  return (
    <div
      className="min-h-screen text-white"
      style={{ background: 'linear-gradient(135deg, #4b79a1 0%, #283e51 100%)' }}
    >
      <AdminHeader />

      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-8">Edit User Profiles</h1>

        {loading ? (
          <p className="text-xl opacity-80">Loading profiles...</p>
        ) : students.length === 0 ? (
          <p className="text-xl opacity-80">No profiles found.</p>
        ) : (
          <div className="bg-white text-black rounded-xl shadow-lg p-6 overflow-x-auto">
            <table className="w-full text-left min-w-[900px]">
              <thead>
                <tr className="border-b">
                  <th className="py-3">Name</th>
                  <th className="py-3">Email</th>
                  <th className="py-3">Grade</th>
                  <th className="py-3">School</th>
                  <th className="py-3">Student ID</th>
                  <th className="py-3 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {students.map(student => (
                  <tr key={student.id} className="border-b">
                    <td className="py-3">{student.full_name}</td>
                    <td className="py-3">{student.email}</td>
                    <td className="py-3">{student.grade}</td>
                    <td className="py-3">{student.school}</td>
                    <td className="py-3">{student.student_id}</td>

                    <td className="py-3 text-center">
                      <Link
                        href={`/admin-subsystem/user_profiles/edit/${student.id}`}
                        className="px-4 py-2 bg-black text-white rounded-lg hover:scale-105 transition-transform"
                      >
                        Edit Profile
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
