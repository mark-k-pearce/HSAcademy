// src/components/SignOutButton.js
'use client'

import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function SignOutButton() {
  const router = useRouter()

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut()

      // Clear storage just in case
      if (typeof window !== 'undefined') {
        localStorage.clear()
        sessionStorage.clear()
      }

      // Redirect to init (stateless start)
      router.replace('/')
    } catch (err) {
      console.error('Error signing out:', err)
      alert('Failed to sign out. Please try again.')
    }
  }

  return (
    <button
      onClick={handleSignOut}
      style={{
        padding: '10px 20px',
        borderRadius: '10px',
        backgroundColor: 'white',
        color: '#5b21b6',
        fontWeight: 'bold',
        cursor: 'pointer'
      }}
    >
      Sign Out
    </button>
  )
}
