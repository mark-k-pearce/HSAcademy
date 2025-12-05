// src/components/ui/SectionHeading.js
'use client'

export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="text-center mb-4">
      <h1 className="text-2xl font-bold text-gray-900">
        {title}
      </h1>

      {subtitle && (
        <p className="text-gray-600 mt-1 text-[15px] leading-normal">
          {subtitle}
        </p>
      )}
    </div>
  )
}
