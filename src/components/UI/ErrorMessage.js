// File: src/components/UI/ErrorMessage.js
'use client'

export default function ErrorMessage({ message }) {
  if (!message) return null
  
  return (
    <p className="text-red-600 font-semibold text-center">{message}</p>
  )
}

