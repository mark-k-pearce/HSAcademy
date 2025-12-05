// File: src/components/UI/CenteredCard.js
'use client'

export default function CenteredCard({ 
  children, 
  maxWidth = 'xl',
  className = '' 
}) {
  const maxWidthClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-xl',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-black p-6">
      <div className={`${maxWidthClasses[maxWidth] || maxWidthClasses.xl} w-full bg-white text-black p-6 rounded-xl shadow-lg ${className}`}>
        {children}
      </div>
    </div>
  )
}

