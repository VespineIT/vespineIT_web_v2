'use client'

import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function PageTransitionOverlay() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)
  const [prevPath, setPrevPath] = useState(pathname)
  const [displayText, setDisplayText] = useState('VESPINE IT')

  const LABELS: Record<string, string> = {
    '/': 'VESPINE IT',
    '/about': 'ABOUT US',
    '/products': 'PRODUCTS',
    '/projects': 'PROJECTS',
    '/careers': 'CAREERS',
  }

  useEffect(() => {
    if (pathname !== prevPath) {
      setDisplayText(LABELS[pathname] || 'VESPINE IT')
      setVisible(true)
      setPrevPath(pathname)
      const t = setTimeout(() => setVisible(false), 900)
      return () => clearTimeout(t)
    }
  }, [pathname]) // eslint-disable-line

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-overlay"
          className="fixed inset-0 z-[9990] flex items-center justify-center overflow-hidden"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          exit={{ scaleY: 0 }}
          style={{
            background: '#F15A24',
            transformOrigin: 'bottom center',
          }}
          transition={{
            duration: 0.45,
            ease: [0.87, 0, 0.13, 1],
          }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, delay: 0.1 }}
            className="font-display font-black text-white text-3xl sm:text-5xl tracking-tight select-none"
            style={{ letterSpacing: '-0.04em' }}
          >
            {displayText}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
