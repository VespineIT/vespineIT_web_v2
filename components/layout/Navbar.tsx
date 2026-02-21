'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X } from 'lucide-react'

const NAV = [
  { href: '/',        label: 'Home'    },
  { href: '/about',   label: 'About'   },
  { href: '/products',label: 'Products'},
  { href: '/projects',label: 'Projects'},
  { href: '/careers', label: 'Careers' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 py-3"
      >
        <div
          className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 rounded-2xl transition-all duration-500"
          style={{
            background: scrolled ? 'var(--surface)' : 'transparent',
            backdropFilter: scrolled ? 'blur(24px)' : 'none',
            WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
            borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
            boxShadow: scrolled ? 'var(--shadow)' : 'none',
          }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-display font-black text-sm"
              style={{ background: 'var(--accent)' }}
            >
              V
            </motion.div>
            <span className="font-display font-black text-lg" style={{ color: 'var(--rim)', letterSpacing: '-0.04em' }}>
              Vespine<span style={{ color: 'var(--accent)' }}>IT</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV.map(link => {
              const active = pathname === link.href
              return (
                <Link key={link.href} href={link.href} className="relative px-4 py-2 rounded-xl">
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-xl"
                      style={{ background: 'var(--bg3)' }}
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span
                    className="relative z-10 text-sm font-medium transition-colors duration-200"
                    style={{ color: active ? 'var(--rim)' : 'var(--rimsoft)' }}
                  >
                    {link.label}
                  </span>
                </Link>
              )
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            {mounted && (
              <motion.button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
                style={{
                  background: 'var(--bg3)',
                  color: 'var(--rimsoft)',
                  border: '1px solid var(--border)',
                }}
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={theme}
                    initial={{ rotate: -30, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 30, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                  >
                    {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>
            )}

            {/* CTA */}
            <motion.a
              href="mailto:services@vespineit.com"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="hidden sm:flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white relative overflow-hidden"
              style={{ background: 'var(--accent)', fontFamily: 'var(--font-display)' }}
            >
              <motion.span
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.4 }}
              />
              <span className="relative">Get in Touch</span>
            </motion.a>

            {/* Mobile burger */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setOpen(!open)}
              className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--bg3)', color: 'var(--rimsoft)', border: '1px solid var(--border)' }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={open ? 'x' : 'm'}
                  initial={{ opacity: 0, rotate: -20 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 20 }}
                  transition={{ duration: 0.15 }}
                >
                  {open ? <X size={16} /> : <Menu size={16} />}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-20 z-40 px-4"
          >
            <div
              className="rounded-2xl p-4 flex flex-col gap-1"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border2)',
                backdropFilter: 'blur(30px)',
                boxShadow: 'var(--shadow-xl)',
              }}
            >
              {NAV.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    className="flex items-center justify-between px-4 py-3 rounded-xl transition-colors"
                    style={{
                      background: pathname === link.href ? 'var(--bg3)' : 'transparent',
                      color: pathname === link.href ? 'var(--rim)' : 'var(--rimsoft)',
                    }}
                  >
                    <span className="font-medium">{link.label}</span>
                    {pathname === link.href && (
                      <div className="w-2 h-2 rounded-full" style={{ background: 'var(--accent)' }} />
                    )}
                  </Link>
                </motion.div>
              ))}

              <div className="pt-3 mt-1" style={{ borderTop: '1px solid var(--border)' }}>
                <a
                  href="mailto:services@vespineit.com"
                  className="flex justify-center py-3 rounded-xl text-sm font-semibold text-white"
                  style={{ background: 'var(--accent)', fontFamily: 'var(--font-display)' }}
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
