// src/components/ui/PrimaryButton.js
'use client'

export default function PrimaryButton({ children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        "w-full px-4 py-3 rounded-lg font-semibold text-white bg-blue-600",
        disabled
          ? "opacity-40 cursor-not-allowed"
          : "hover:bg-blue-700 active:bg-blue-800"
      ].join(' ')}
    >
      {children}
    </button>
  )
}
