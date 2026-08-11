import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Cursor() {
  const [isPointer, setIsPointer] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Only enable on fine pointer devices
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setIsVisible(true)
      
      const handleMouseMove = (e) => {
        const target = e.target
        if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('button') || target.closest('a')) {
          setIsPointer(true)
        } else {
          setIsPointer(false)
        }
      }

      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  if (!isVisible) return null

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
      initial={{ scale: 0 }}
      animate={{ scale: isPointer ? 1.5 : 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <motion.div
        className="w-4 h-4 bg-bone rounded-full"
        animate={{
          x: 0,
          y: 0,
        }}
        style={{
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </motion.div>
  )
}