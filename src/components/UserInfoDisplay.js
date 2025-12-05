// src/components/UserInfoDisplay.js
'use client'

export default function UserInfoDisplay({ profile, user }) {
  if (!profile && !user) return null

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-8 max-w-md">
      {/* Name */}
      <h2 className="text-2xl font-bold text-white mb-2">
        {profile?.full_name || 'Name not set'}
      </h2>

      {/* Email */}
      <p className="text-white/80 mb-1">
        Email: <span className="font-medium">{user?.email || 'Not available'}</span>
      </p>

      {/* Student ID */}
      <p className="text-white/80 mb-1">
        Student ID:{' '}
        <span className="font-mono font-bold">
          {profile?.student_id || 'Generating...'}
        </span>
      </p>

      {/* Date of Birth */}
      <p className="text-white/80 mb-1">
        DOB: <span className="font-medium">{profile?.date_of_birth || 'Not set'}</span>
      </p>

      {/* School */}
      <p className="text-white/80 mb-1">
        School: <span className="font-medium">{profile?.school || 'Not set'}</span>
      </p>

      {/* Grade */}
      <p className="text-white/80">
        Grade: <span className="font-medium">{profile?.grade || 'Not set'}</span>
      </p>
    </div>
  )
}
