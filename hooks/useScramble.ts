'use client'

import { useState, useEffect, useCallback } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&'

export function useScramble(text: string, trigger: boolean, speed = 28) {
  const [output, setOutput] = useState('')
  
  const scramble = useCallback(() => {
    let iteration = 0
    const targetLen = text.length
    
    const interval = setInterval(() => {
      const resolved = Math.floor(iteration / 2.5)
      setOutput(
        text
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' '
            if (i < resolved) return char
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')
      )
      iteration++
      if (resolved >= targetLen) {
        clearInterval(interval)
        setOutput(text)
      }
    }, speed)
    
    return () => clearInterval(interval)
  }, [text, speed])
  
  useEffect(() => {
    if (!trigger) return
    const cleanup = scramble()
    return cleanup
  }, [trigger, scramble])
  
  return output || text
}
