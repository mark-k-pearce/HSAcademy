// File: src/components/UI/PageLoadingState.js
'use client'

export default function PageLoadingState({ message = 'Loading...', fullScreen = true }) {
  const containerClasses = fullScreen
    ? 'min-h-screen flex items-center justify-center bg-white text-black'
    : 'flex items-center justify-center p-8'

  return (
    <div className={`${containerClasses} text-2xl`}>
      <p>{message}</p>
    </div>
  )
}

