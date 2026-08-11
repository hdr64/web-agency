import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import clsx from 'clsx'

export default function MagneticButton({ children, variant = 'primary', className = '', ...props }) {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouse = (e) => {
    const { clientX, clientY } = e
    const { width, height, left, top } = ref.current.getBoundingClientRect()
    const x = clientX - (left + width / 2)
    const y = clientY - (top + height / 2)
    setPosition({ x: x * 0.3, y: y * 0.3 })
  }

  const reset = () => setPosition({ x: 0, y: 0 })

  const baseClasses = 'relative inline-flex items-center justify-center px-8 py-4 rounded-full font-display font-bold text-lg transition-colors duration-300'
  const variantClasses = {
    primary: 'bg-amber text-ink-950 hover:bg-bone',
    ghost: 'bg-transparent text-bone border border-ink-700 hover:border-amber hover:text-amber'
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={clsx(baseClasses, variantClasses[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  )
}