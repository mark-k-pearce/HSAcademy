// src/hooks/useExams.js
'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function useExams(fetchExams) {
  const [exams, setExams] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!fetchExams) return

    let isMounted = true

    const fetchAllExams = async () => {
      try {
        const { data, error } = await supabase.from('exams').select('*')
        if (error) {
          console.error('Error fetching exams:', error)
          return
        }
        if (isMounted) setExams(data)
      } catch (err) {
        console.error('Unexpected error fetching exams:', err)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchAllExams()
    return () => { isMounted = false }
  }, [fetchExams])

  return { exams, loading }
}
