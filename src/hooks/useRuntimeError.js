// File: src/hooks/useRuntimeError.js
'use client'

import { useEffect, useState } from 'react'

export function useRuntimeError() {
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('last_runtime_error')
      if (raw) {
        setError(JSON.parse(raw))
      }
    } catch (err) {
      setError({
        message: 'Failed reading stored error',
        details: String(err),
      })
    } finally {
      setLoading(false)
    }
  }, [])

  return { error, loading }
}

