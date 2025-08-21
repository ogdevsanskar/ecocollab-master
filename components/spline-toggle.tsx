'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Globe, EyeOff } from 'lucide-react'
import { useSpline } from './spline-provider'

export function SplineToggle() {
  const { isSplineEnabled, toggleSpline } = useSpline()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleSpline}
      className="p-2 hover:bg-white/10"
      title={isSplineEnabled ? 'Hide 3D Earth' : 'Show 3D Earth'}
    >
      {isSplineEnabled ? (
        <Globe className="w-4 h-4 text-[#328CC1]" />
      ) : (
        <EyeOff className="w-4 h-4 text-gray-400" />
      )}
    </Button>
  )
}

export default SplineToggle
