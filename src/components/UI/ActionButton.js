// File: src/components/UI/ActionButton.js
'use client'

import Link from 'next/link'

export default function ActionButton({ 
  href, 
  onClick, 
  children, 
  variant = 'default',
  className = '' 
}) {
  const baseClasses = 'px-4 py-2 rounded-lg transition-transform hover:scale-105'
  
  const variantClasses = {
    default: 'bg-black text-white',
    edit: 'bg-black text-white',
    delete: 'bg-red-600 text-white',
    primary: 'bg-blue-600 text-white',
  }

  const classes = `${baseClasses} ${variantClasses[variant] || variantClasses.default} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}

