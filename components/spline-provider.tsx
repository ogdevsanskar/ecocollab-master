'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

interface SplineContextProps {
  isSplineEnabled: boolean
  toggleSpline: () => void
}

const SplineContext = createContext<SplineContextProps | undefined>(undefined)

export function SplineProvider({ children }: { children: ReactNode }) {
  const [isSplineEnabled, setIsSplineEnabled] = useState(true)

  const toggleSpline = () => {
    setIsSplineEnabled(prev => !prev)
  }

  return (
    <SplineContext.Provider value={{ isSplineEnabled, toggleSpline }}>
      {children}
    </SplineContext.Provider>
  )
}

export function useSpline() {
  const context = useContext(SplineContext)
  if (context === undefined) {
    throw new Error('useSpline must be used within a SplineProvider')
  }
  return context
}

export default SplineProvider
