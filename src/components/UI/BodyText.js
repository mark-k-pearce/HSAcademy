// src/components/ui/BodyText.js
'use client'

export default function BodyText({ children }) {
  return (
    <p className="text-gray-700 text-[15px] leading-relaxed whitespace-pre-wrap">
      {children}
    </p>
  )
}
