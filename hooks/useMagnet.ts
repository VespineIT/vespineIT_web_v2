'use client'

import { useRef, useState, useCallback } from 'react'

export function useMagnet(strength = 0.4) {
  const ref = useRef<HTMLElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    setPos({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    })
  }, [strength])

  const onMouseLeave = useCallback(() => {
    setPos({ x: 0, y: 0 })
  }, [])

  return { ref, pos, onMouseMove, onMouseLeave }
}
