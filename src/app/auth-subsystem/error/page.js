'use client'

import { useEffect } from 'react'

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error('🔥 Global Runtime Error:', error)
  }, [error])

  return (
    <html>
      <body className="min-h-screen flex items-center justify-center bg-red-50 p-6 text-black">
        <div className="bg-white shadow-xl rounded-xl p-8 max-w-lg w-full space-y-4 border border-red-300">
          <h1 className="text-2xl font-bold text-red-600">Runtime Error Captured</h1>

          <pre className="bg-gray-100 p-4 rounded max-h-80 overflow-auto text-sm text-red-700">
{JSON.stringify(error, null, 2)}
          </pre>

          <button
            onClick={() => reset()}
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Try Again
          </button>

          <button
            onClick={() => (window.location.href = '/auth-subsystem/user-welcome')}
            className="w-full py-3 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
          >
            Back to Login
          </button>
        </div>
      </body>
    </html>
  )
}
