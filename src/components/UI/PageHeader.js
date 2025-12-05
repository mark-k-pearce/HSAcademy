// File: src/components/UI/PageHeader.js
'use client'

export default function PageHeader({ title, subtitle, center = true }) {
  return (
    <div className={center ? 'text-center space-y-2' : 'space-y-2'}>
      <h1 className="text-3xl font-bold">{title}</h1>
      {subtitle && <p className="text-gray-600">{subtitle}</p>}
    </div>
  )
}

