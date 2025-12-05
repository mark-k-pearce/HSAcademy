// src/components/ui/ErrorBox.js
'use client'

export default function ErrorBox({ message }) {
  return (
    <div className="min-h-screen flex items-center justify-center text-black text-[16px]">
      {message}
    </div>
  )
}
