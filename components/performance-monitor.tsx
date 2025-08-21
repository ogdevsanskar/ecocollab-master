"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

interface PerformanceMetrics {
  pageLoadTime: number
  renderTime: number
  navigationTime: number
}

export default function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const startTime = performance.now()
    
    // Monitor page load performance
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'navigation') {
          const navEntry = entry as PerformanceNavigationTiming
          setMetrics({
            pageLoadTime: navEntry.loadEventEnd - navEntry.loadEventStart,
            renderTime: navEntry.domContentLoadedEventEnd - navEntry.domContentLoadedEventStart,
            navigationTime: navEntry.domContentLoadedEventStart - navEntry.fetchStart
          })
        }
      }
    })

    observer.observe({ entryTypes: ['navigation'] })

    // Track component render time
    const renderEndTime = performance.now()
    console.log(`${pathname} rendered in ${(renderEndTime - startTime).toFixed(2)}ms`)

    return () => {
      observer.disconnect()
    }
  }, [pathname])

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  return (
    <div className="fixed bottom-4 left-4 z-50 bg-black/80 text-white p-2 rounded text-xs">
      <div>Page: {pathname}</div>
      {metrics && (
        <>
          <div>Load: {metrics.pageLoadTime.toFixed(2)}ms</div>
          <div>Render: {metrics.renderTime.toFixed(2)}ms</div>
          <div>Nav: {metrics.navigationTime.toFixed(2)}ms</div>
        </>
      )}
    </div>
  )
}
