// src/components/ui/PageContainer.js
'use client'

export default function PageContainer({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col overflow-hidden">
      {children}
    </div>
  )
}
