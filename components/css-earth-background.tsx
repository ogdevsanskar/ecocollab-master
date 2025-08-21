'use client'

import React, { memo } from 'react'
import { useSpline } from './spline-provider'
import { usePathname } from 'next/navigation'
import '../styles/css-earth-fallback.css'

interface CSSEarthBackgroundProps {
  className?: string
  fullscreen?: boolean
}

const CSSEarthBackground = memo(function CSSEarthBackground({ 
  className = '', 
  fullscreen = false
}: CSSEarthBackgroundProps) {
  const { isSplineEnabled } = useSpline()
  const pathname = usePathname()
  
  // Only show on landing page and when enabled
  const showEarth = isSplineEnabled && pathname === '/'

  if (!showEarth) return null

  return (
    <div className={`css-earth-background ${className}`}>
      <div className="css-earth-stars"></div>
      <div className="css-earth-atmosphere"></div>
      <div className="css-earth-sphere"></div>
      <div className="css-earth-continents"></div>
      
      {/* Earth Info Overlay */}
      <div className="absolute bottom-6 left-6 z-10 text-white/60 text-xs">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span>CSS Earth Animation Active</span>
        </div>
      </div>
    </div>
  )
})

export { CSSEarthBackground }
export default CSSEarthBackground
