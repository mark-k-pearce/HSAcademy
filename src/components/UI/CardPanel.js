// src/components/ui/CardPanel.js
'use client'

export default function CardPanel({ children }) {
  return (
    <div className="w-full max-w-md bg-white rounded-xl shadow-md p-8 space-y-6">
      {children}
    </div>
  )
}
