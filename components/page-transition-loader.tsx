"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Loader2 } from "lucide-react"

export default function PageTransitionLoader() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleStart = () => setIsLoading(true)
    const handleComplete = () => setIsLoading(false)

    // Note: Next.js 13+ app router doesn't have router events
    // This is a fallback approach for transition loading states
    
    return () => {
      // Cleanup if needed
    }
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        >
          <div className="glass p-6 rounded-lg flex flex-col items-center space-y-4">
            <Loader2 className="w-8 h-8 animate-spin text-[#328CC1]" />
            <p className="text-sm text-[#F6F6F6]">Loading page...</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
