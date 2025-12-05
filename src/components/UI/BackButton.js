// File: src/components/UI/BackButton.js
'use client'

import { useRouter } from 'next/navigation'

export default function BackButton({ href, onClick, label = '← Back', className = '' }) {
  const router = useRouter()

  const handleClick = () => {
    if (onClick) {
      onClick()
    } else if (href) {
      router.push(href)
    }
  }

  return (
    <button
      onClick={handleClick}
      className={`w-full py-3 bg-white border border-gray-400 rounded-lg hover:bg-gray-100 transition ${className}`}
    >
      {label}
    </button>
  )
}

