// src/components/LoginButton.js
'use client'

import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function LoginButton() {
  const router = useRouter()

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth-subsystem/google/callback` }
    })
    if (error) console.error(error)
  }

  return (
    <button
      onClick={signInWithGoogle}
      className="px-12 py-4 text-xl font-bold rounded-full text-purple-800 bg-white shadow-lg hover:bg-gray-100 active:scale-95 transition cursor-pointer"
    >
      Sign in with Google
    </button>
  )
}
