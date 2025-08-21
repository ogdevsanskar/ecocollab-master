'use client'

import React, { memo, useState, useEffect, useRef, Suspense } from 'react'
import { useSpline } from './spline-provider'
import { usePathname } from 'next/navigation'

// Lazy load the CSS Earth fallback
const CSSEarthBackground = React.lazy(() => import('./css-earth-background'))

interface SplineEarthBackgroundProps {
  className?: string
  fullscreen?: boolean
}

const SplineEarthBackground = memo(function SplineEarthBackground({ 
  className = '', 
  fullscreen = false
}: SplineEarthBackgroundProps) {
  const { isSplineEnabled } = useSpline()
  const pathname = usePathname()
  const [isLoaded, setIsLoaded] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentUrl, setCurrentUrl] = useState('https://my.spline.design/realisticearthwithdayandnightcycle-DTi2ZU8VDvK6j8H6n5lf8gvo/')
  const [useFallback, setUseFallback] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  
  // Fallback URLs in case the primary one fails
  const splineUrls = [
    'https://my.spline.design/realisticearthwithdayandnightcycle-DTi2ZU8VDvK6j8H6n5lf8gvo/',
    'https://my.spline.design/cubeaxiswebsiteupdatedinprod-c7eb2ea95c5e22c50b14b5333ee86583/'
  ]
  
  // Only show on landing page and when enabled
  const showSpline = isSplineEnabled && pathname === '/'
  
  // Debug logging
  useEffect(() => {
    console.log('Spline Debug:', {
      isSplineEnabled,
      pathname,
      showSpline,
      shouldRender,
      isVisible,
      error,
      currentUrl
    })
  }, [isSplineEnabled, pathname, showSpline, shouldRender, isVisible, error, currentUrl])

  useEffect(() => {
    if (showSpline) {
      setShouldRender(true)
      // Delay rendering to prioritize other content
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 200)
      return () => clearTimeout(timer)
    } else {
      setShouldRender(false)
      setIsVisible(false)
      setIsLoaded(false)
    }
  }, [showSpline])

  // Don't render if not needed
  if (!shouldRender) return null

  // Use CSS fallback if Spline failed
  if (useFallback) {
    return (
      <Suspense fallback={<div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-emerald-950" />}>
        <CSSEarthBackground fullscreen={fullscreen} className={className} />
      </Suspense>
    )
  }

  const containerClass = fullscreen 
    ? `spline-earth-fullscreen ${className} transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`
    : `spline-earth-container ${className} transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`

  return (
    <div className={containerClass}>
      {isVisible && (
        <>
          <iframe
            ref={iframeRef}
            src={currentUrl}
            className="spline-earth-iframe"
            title="3D Earth Background - EcoCollab"
            frameBorder="0"
            width="100%"
            height="100%"
            loading="lazy"
            allow="camera; microphone; gyroscope; accelerometer; xr-spatial-tracking; vr"
            allowFullScreen
            onLoad={() => {
              console.log('Spline iframe loaded successfully:', currentUrl)
              setIsLoaded(true)
              setError(null)
            }}
            onError={(e) => {
              console.error('Spline background failed to load:', currentUrl, e)
              
              // Try next URL in fallback list
              const currentIndex = splineUrls.indexOf(currentUrl)
              const nextIndex = currentIndex + 1
              
              if (nextIndex < splineUrls.length) {
                console.log('Trying fallback URL:', splineUrls[nextIndex])
                setCurrentUrl(splineUrls[nextIndex])
                setError(null)
              } else {
                console.log('All Spline URLs failed, using CSS fallback')
                setUseFallback(true)
                setError('Using CSS Earth animation as fallback')
                setIsLoaded(false)
              }
            }}
          />
          
          {/* Loading indicator */}
          {!isLoaded && !error && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-10">
              <div className="text-center">
                <div className="w-8 h-8 border-2 border-[#328CC1] border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                <p className="text-[#328CC1] text-xs">Loading 3D Earth...</p>
              </div>
            </div>
          )}
          
          {/* Error indicator */}
          {error && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-10">
              <div className="text-center">
                <div className="text-red-400 text-xs mb-2">⚠️ {error}</div>
                <button 
                  onClick={() => {
                    console.log('Retrying Spline load...')
                    setError(null)
                    setIsLoaded(false)
                    setUseFallback(false)
                    // Reset to first URL and try again
                    setCurrentUrl(splineUrls[0])
                    setIsVisible(false)
                    setTimeout(() => setIsVisible(true), 100)
                  }}
                  className="text-[#328CC1] text-xs underline hover:text-[#2A7AB0]"
                >
                  Retry
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
})

export { SplineEarthBackground }
export default SplineEarthBackground
