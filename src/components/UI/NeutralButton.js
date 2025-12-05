// src/components/ui/NeutralButton.js
'use client'

export default function NeutralButton({ children, onClick, active }) {
  return (
    <button
      onClick={onClick}
      className={[
        "w-full px-4 py-3 rounded-lg border",
        active
          ? "bg-yellow-200 border-yellow-500 text-gray-800"
          : "bg-white border-gray-300 hover:bg-gray-100 active:bg-gray-200"
      ].join(' ')}
    >
      {children}
    </button>
  )
}
