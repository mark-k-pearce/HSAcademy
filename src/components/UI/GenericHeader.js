// src/components/ui/GenericHeader.js
'use client'

export default function GenericHeader({ title, subtitle, rightArea }) {
  return (
    <header
      className="h-16 flex items-center justify-between px-6 text-white"
      style={{ background: '#007C91' }}
    >
      {/* Left: Title + Subtitle */}
      <div className="text-sm">
        {title && (
          <div className="font-semibold text-[15px]">
            {title}
          </div>
        )}
        {subtitle && (
          <div className="text-xs opacity-90">
            {subtitle}
          </div>
        )}
      </div>

      {/* Right: Optional custom area */}
      <div className="text-right text-xs">
        {rightArea}
      </div>
    </header>
  )
}
