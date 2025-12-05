// File: src/components/UI/LoginMethodSelector.js
'use client'

export default function LoginMethodSelector({ options }) {
  return (
    <div className="space-y-4">
      {options.map((option, index) => (
        <button
          key={index}
          onClick={option.onClick}
          className={`w-full py-4 rounded-lg text-lg font-semibold transition ${
            option.primary
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-700 text-white hover:bg-gray-800'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

