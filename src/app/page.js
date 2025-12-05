// src/app/page.js
'use client'

import { useEffect } from 'react'

export default function InitPage() {

  useEffect(() => {
    console.log("🔴 INIT: FULL AUTH RESET STARTED")

    try {
      // 1. Clear localStorage
      localStorage.clear()
      console.log("🧹 localStorage cleared")

      // 2. Clear sessionStorage
      sessionStorage.clear()
      console.log("🧹 sessionStorage cleared")

      // 3. Clear ALL cookies (Supabase + Google tokens)
      document.cookie.split(";").forEach(cookie => {
        const eqPos = cookie.indexOf("=")
        const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie
        document.cookie =
          name.trim() +
          "=;expires=" +
          new Date(0).toUTCString() +
          ";path=/"
      })
      console.log("🧹 Cookies cleared")

    } catch (err) {
      console.error("⚠️ RESET ERROR", err)
    }

    // 4. Delay slightly so browser finishes clearing tokens
    setTimeout(() => {
      console.log("🔵 INIT: Redirecting to user-welcome…")
      window.location.href = "/auth-subsystem/user-welcome"
    }, 150)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center text-xl text-white">
      Resetting authentication…
    </div>
  )
}
