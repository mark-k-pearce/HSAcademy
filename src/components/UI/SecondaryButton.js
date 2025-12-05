// src/components/ui/SecondaryButton.js
'use client'

export default function SecondaryButton({ children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        "w-full px-4 py-3 rounded-lg border bg-white",
        disabled
          ? "bg-gray-300 text-gray-600 cursor-not-allowed"
          : "border-gray-300 hover:bg-gray-100 active:bg-gray-200"
      ].join(' ')}
    >
      {children}
    </button>
  )
}
