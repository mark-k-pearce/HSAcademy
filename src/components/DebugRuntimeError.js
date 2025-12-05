// File: src/components/DebugRuntimeError.js
'use client'

import { useRuntimeError } from '@/hooks/useRuntimeError'

export default function DebugRuntimeError() {
  const { error, loading } = useRuntimeError()

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white p-10">
      <div className="max-w-2xl w-full bg-gray-900 p-6 rounded-xl space-y-4">
        <h1 className="text-3xl font-bold mb-4 text-red-400">
          Last Runtime Error
        </h1>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <pre className="text-sm whitespace-pre-wrap bg-gray-800 p-4 rounded-lg">
            {JSON.stringify(error, null, 2)}
          </pre>
        ) : (
          <p>No runtime errors recorded yet.</p>
        )}
      </div>
    </div>
  )
}

