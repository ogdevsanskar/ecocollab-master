import React from 'react'

interface ProgressBarProps {
  progress: number
  className?: string
  height?: 'h-2' | 'h-3' | 'h-4'
  variant?: 'default' | 'gradient'
}

export function ProgressBar({ 
  progress, 
  className = '', 
  height = 'h-3',
  variant = 'default'
}: ProgressBarProps) {
  const progressBarClass = `progress-${Math.round(progress)}`
  
  const backgroundClass = variant === 'gradient' 
    ? 'bg-gradient-to-r from-[#328CC1] to-[#145214]'
    : 'bg-[#145214]'

  return (
    <div className={`w-full bg-gray-700 rounded-full ${height} ${className}`}>
      <div
        className={`${backgroundClass} ${height} rounded-full transition-all duration-500 ${progressBarClass}`}
        data-progress={progress}
      />
    </div>
  )
}
