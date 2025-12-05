// src/components/ui/Spinner.js
'use client'

export default function Spinner({ message = "Loading…" }) {
  return (
    <div className="min-h-screen flex items-center justify-center text-black text-[16px]">
      {message}
    </div>
  )
}
