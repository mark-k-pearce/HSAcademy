// File: src/app/layout.js
'use client'

import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { useEffect } from 'react'
import { initGlobalErrorCapture } from '@/lib/globalErrorCapture'

// 🔥 TEMPORARY: diagnostic import to identify the real problem
import AuthEventLogger from '@/components/AuthEventLogger'
console.log("### IMPORTED AuthEventLogger:", AuthEventLogger)

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export default function RootLayout({ children }) {
  useEffect(() => {
    // Capture errors (safe)
    initGlobalErrorCapture()
  }, [])

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-white text-black`}
      >
        {/* 🔥 Auth event logger (not causing the crash — the import path is) */}
        <AuthEventLogger />

        {children}
      </body>
    </html>
  )
}
