// src/components/ui/InfoBox.js
'use client'

export default function InfoBox({ children }) {
  return (
    <div className="p-4 bg-blue-50 border border-blue-200 rounded-md text-blue-800 text-sm leading-relaxed">
      {children}
    </div>
  )
}
