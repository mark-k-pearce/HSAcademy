// File: src/components/ExamHeader.js
'use client'

/**
 * Reusable header component for exam pages
 * Supports instructions, run, and review pages with consistent styling
 */
export default function ExamHeader({
  timeRemaining = null, // in seconds
  timerFormat = 'mmss', // 'mmss' or 'hhmm'
  centerContent,
  examType = null,
  referenceCode = null,
  showTimer = true,
  showRightSection = true,
}) {
  // Format time as MM:SS
  const formatTimeMMSS = (seconds) => {
    if (seconds <= 0 || seconds === null) return '00:00'
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  // Format time as HH:MM with Hours/Mins labels
  const formatTimeHHMM = (seconds) => {
    if (seconds <= 0 || seconds === null) {
      return { hours: '00', minutes: '00' }
    }
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    return {
      hours: hours.toString().padStart(2, '0'),
      minutes: mins.toString().padStart(2, '0')
    }
  }

  const renderTimer = () => {
    if (!showTimer || timeRemaining === null) return null

    if (timerFormat === 'hhmm') {
      const timeDisplay = formatTimeHHMM(timeRemaining)
      return (
        <div className="flex-1 text-left text-xs">
          <div>Time Remaining</div>
          <div className="flex items-baseline gap-1">
            <div className="flex flex-col items-center">
              <span className="font-mono text-lg">{timeDisplay.hours}</span>
              <span className="font-mono text-sm leading-tight">Hours</span>
            </div>
            <span className="font-mono text-lg">:</span>
            <div className="flex flex-col items-center">
              <span className="font-mono text-lg">{timeDisplay.minutes}</span>
              <span className="font-mono text-sm leading-tight">Mins</span>
            </div>
          </div>
        </div>
      )
    }

    // Default: MM:SS format
    return (
      <div className="flex-1 text-left text-xs">
        <div>Time Remaining</div>
        <div className="text-lg font-mono">{formatTimeMMSS(timeRemaining)}</div>
      </div>
    )
  }

  return (
    <header
      className="h-16 flex items-center justify-between px-6 text-white"
      style={{ background: '#007C91' }}
    >
      {/* Left: Timer */}
      {showTimer ? renderTimer() : <div className="flex-1" />}

      {/* Center: Custom content */}
      <div className="flex-1 text-center">
        {centerContent}
      </div>

      {/* Right: Exam type and reference code */}
      {showRightSection && examType && referenceCode ? (
        <div className="flex-1 text-right text-sm">
          <div className="font-semibold">{examType}</div>
          <div>{referenceCode}</div>
        </div>
      ) : (
        <div className="flex-1" />
      )}
    </header>
  )
}

