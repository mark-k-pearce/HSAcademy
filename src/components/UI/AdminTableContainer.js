// File: src/components/UI/AdminTableContainer.js
'use client'

export default function AdminTableContainer({ children, className = '' }) {
  return (
    <div className={`bg-white text-black p-6 rounded-xl shadow-lg overflow-x-auto mb-10 ${className}`}>
      {children}
    </div>
  )
}

