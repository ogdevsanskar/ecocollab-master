"use client"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"

// Pre-fetch critical routes for faster navigation
const CRITICAL_ROUTES = [
  '/dashboard',
  '/projects',
  '/projects/create',
  '/collaboration',
  '/data-integration',
  '/funding'
]

export default function RoutePreloader() {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Preload critical routes on app start
    const preloadRoutes = () => {
      CRITICAL_ROUTES.forEach(route => {
        if (route !== pathname) {
          router.prefetch(route)
        }
      })
    }

    // Use requestIdleCallback for better performance
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      window.requestIdleCallback(preloadRoutes)
    } else {
      // Fallback for browsers without requestIdleCallback
      setTimeout(preloadRoutes, 100)
    }

    // Preload routes on hover (for better perceived performance)
    const handleLinkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const link = target.closest('a')
      
      if (link && link.href && typeof window !== 'undefined' && link.origin === window.location.origin) {
        const href = new URL(link.href).pathname
        if (CRITICAL_ROUTES.includes(href)) {
          router.prefetch(href)
        }
      }
    }

    // Only add event listeners on the client side
    if (typeof document !== 'undefined') {
      document.addEventListener('mouseover', handleLinkHover)
      
      return () => {
        document.removeEventListener('mouseover', handleLinkHover)
      }
    }
  }, [router, pathname])

  return null
}
