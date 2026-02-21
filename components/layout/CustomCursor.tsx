'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

export default function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isHidden, setIsHidden] = useState(true)

  const rawX = useMotionValue(-200)
  const rawY = useMotionValue(-200)
  const dotX = useSpring(rawX, { stiffness: 700, damping: 40, mass: 0.3 })
  const dotY = useSpring(rawY, { stiffness: 700, damping: 40, mass: 0.3 })
  const ringX = useSpring(rawX, { stiffness: 150, damping: 22, mass: 0.8 })
  const ringY = useSpring(rawY, { stiffness: 150, damping: 22, mass: 0.8 })

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(hover: none)').matches
    if (isTouchDevice) return

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      if (isHidden) setIsHidden(false)
    }
    const onEnter = () => setIsHidden(false)
    const onLeave = () => setIsHidden(true)
    const onDown  = () => setIsClicking(true)
    const onUp    = () => setIsClicking(false)

    const checkPointer = (e: MouseEvent) => {
      const el = document.elementFromPoint(e.clientX, e.clientY)
      if (!el) return
      const style = window.getComputedStyle(el)
      const cursor = style.getPropertyValue('cursor')
      setIsPointer(cursor === 'pointer' || el.tagName === 'A' || el.tagName === 'BUTTON')
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousemove', checkPointer)
    document.addEventListener('mouseenter', onEnter)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousemove', checkPointer)
      document.removeEventListener('mouseenter', onEnter)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
    }
  }, [rawX, rawY, isHidden])

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden>
      {/* Dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
        animate={{
          width: isClicking ? 6 : isPointer ? 0 : 8,
          height: isClicking ? 6 : isPointer ? 0 : 8,
          opacity: isHidden ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
        style={{
          x: dotX,
          y: dotY,
          background: '#F15A24',
          boxShadow: '0 0 8px rgba(241,90,36,0.8)',
        }}
      />

      {/* Ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F15A24]"
        animate={{
          width: isClicking ? 20 : isPointer ? 44 : 32,
          height: isClicking ? 20 : isPointer ? 44 : 32,
          opacity: isHidden ? 0 : isPointer ? 0.8 : 0.4,
          borderColor: isPointer ? '#F15A24' : 'rgba(241,90,36,0.6)',
          boxShadow: isPointer
            ? '0 0 16px rgba(241,90,36,0.3), inset 0 0 8px rgba(241,90,36,0.1)'
            : '0 0 0 transparent',
        }}
        transition={{ duration: 0.2 }}
      />
    </div>
  )
}
