// File: src/components/UI/AuthPageContainer.js
'use client'

export default function AuthPageContainer({ children, maxWidth = 'lg' }) {
  const maxWidthClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-white text-black">
      <div className={`${maxWidthClasses[maxWidth] || maxWidthClasses.lg} w-full bg-white text-black rounded-2xl shadow-2xl p-8 space-y-8`}>
        {children}
      </div>
    </div>
  )
}

