'use client'

import { useEffect, useState, useRef } from 'react'
import dynamic from 'next/dynamic'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { EASE_OUT_EXPO } from '@/lib/animations'

const HeroScene = dynamic(() => import('@/components/three/HeroScene'), { ssr: false })

// ── Split characters with masked reveal ───────────────────────────────────
function SplitReveal({
  text,
  delay = 0,
  className = '',
  style = {},
}: {
  text: string
  delay?: number
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <span className={className} style={{ display: 'inline-flex', flexWrap: 'nowrap', ...style }}>
      {text.split('').map((char, i) => (
        <span key={i} className="clip-wrap">
          <motion.span
            style={{ display: 'inline-block', willChange: 'transform' }}
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              delay: delay + i * 0.04,
              duration: 0.75,
              ease: EASE_OUT_EXPO,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

// ── Animated counter ──────────────────────────────────────────────────────
function TypewriterLine({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t0 = setTimeout(() => {
      let i = 0
      const iv = setInterval(() => {
        setDisplayed(text.slice(0, ++i))
        if (i >= text.length) { setDone(true); clearInterval(iv) }
      }, 35)
      return () => clearInterval(iv)
    }, delay)
    return () => clearTimeout(t0)
  }, [text, delay])

  return (
    <span>
      {displayed}
      {!done && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
          style={{ display: 'inline-block', width: '2px', height: '1em', background: '#F15A24', verticalAlign: 'text-bottom', borderRadius: '1px', marginLeft: '2px' }}
        />
      )}
    </span>
  )
}

// ── Floating node decoration ──────────────────────────────────────────────
function FloatNode({ x, y, size, delay }: { x: string; y: string; size: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: x, top: y,
        width: size, height: size,
        background: 'radial-gradient(circle, rgba(241,90,36,0.3) 0%, transparent 70%)',
        filter: 'blur(1px)',
      }}
      animate={{ y: [0, -20, 0], opacity: [0.4, 0.8, 0.4] }}
      transition={{ duration: 5 + delay, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

export default function Hero() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const ts = [
      setTimeout(() => setPhase(1), 400),   // 3D loads
      setTimeout(() => setPhase(2), 800),   // name letters
      setTimeout(() => setPhase(3), 2200),  // sub-headline
      setTimeout(() => setPhase(4), 2900),  // descriptor
      setTimeout(() => setPhase(5), 3400),  // CTAs
      setTimeout(() => setPhase(6), 4000),  // bottom strip
    ]
    return () => ts.forEach(clearTimeout)
  }, [])

  return (
    <section
      className="relative min-h-[100svh] flex items-center overflow-hidden blueprint-grid"
      style={{ background: 'var(--bg)' }}
    >
      {/* Gradient radial center glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 70% at 65% 50%, rgba(241,90,36,0.06) 0%, transparent 65%)',
        }}
      />

      {/* Three.js canvas (right side) */}
      {phase >= 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 0 }}
        >
          <HeroScene />
        </motion.div>
      )}

      {/* Floating ambient nodes */}
      <FloatNode x="8%"  y="20%" size={120} delay={0} />
      <FloatNode x="80%" y="70%" size={90}  delay={1.5} />
      <FloatNode x="60%" y="15%" size={60}  delay={3} />

      {/* Vertical scan line */}
      <motion.div
        className="absolute top-0 w-px h-full pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--accent), transparent)', left: '50%', opacity: 0.08 }}
        animate={{ scaleY: [0, 1, 0] }}
        transition={{ duration: 2, delay: 0.5, ease: EASE_OUT_EXPO }}
      />

      {/* ── Main content ─────────────────────────────────── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 w-full">
        <div className="max-w-3xl">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-10"
            style={{
              background: 'var(--accent-lo)',
              border: '1px solid rgba(241,90,36,0.25)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: 'var(--accent)',
              letterSpacing: '0.08em',
            }}
          >
            <motion.span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: 'var(--accent)' }}
              animate={{ scale: [1, 1.8, 1], opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
            DIGITAL TRANSFORMATION STUDIO · COLOMBO
          </motion.div>

          {/* ── Main heading ─────────────────────────────── */}
          <h1
            className="font-display font-black leading-none mb-3"
            style={{
              fontSize: 'clamp(3.5rem, 9vw, 8.5rem)',
              letterSpacing: '-0.04em',
              color: 'var(--rim)',
            }}
          >
            {phase >= 2 && (
              <>
                <SplitReveal text="VESPINE" delay={0} />
                
                <SplitReveal
                  text="IT"
                  delay={0.32}
                  style={{ color: 'var(--accent)' }}
                />
              </>
            )}
          </h1>

          {/* Animated SVG underline stroke */}
          {phase >= 3 && (
            <div className="mb-6 h-3">
              <svg viewBox="0 0 600 16" className="w-full max-w-xl" fill="none">
                <motion.path
                  d="M2,10 Q120,2 240,11 Q360,20 480,7 Q540,3 598,9"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.7 }}
                  transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
                />
              </svg>
            </div>
          )}

          {/* Typewriter sub-headline */}
          {phase >= 3 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="font-display font-semibold mb-6"
              style={{
                fontSize: 'clamp(1.1rem, 3vw, 2rem)',
                color: 'var(--rimsoft)',
                letterSpacing: '-0.02em',
              }}
            >
              <TypewriterLine
                text="Transforming Business Through Technology."
                delay={200}
              />
            </motion.p>
          )}

          {/* Descriptor */}
          {phase >= 4 && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="text-base sm:text-lg leading-relaxed mb-10 max-w-xl"
              style={{ color: 'var(--rimsoft)' }}
            >
              We partner with ambitious companies to architect AI-powered products, 
              cloud infrastructure, and digital experiences that scale without compromise.
            </motion.p>
          )}

          {/* CTAs */}
          {phase >= 5 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap gap-4 items-center"
            >
              <Link href="/projects">
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(241,90,36,0.4)' }}
                  whileTap={{ scale: 0.96 }}
                  className="group relative flex items-center gap-2.5 px-7 py-4 rounded-xl text-white font-semibold overflow-hidden"
                  style={{ background: 'var(--accent)', fontFamily: 'var(--font-display)', fontSize: '0.95rem' }}
                >
                  <motion.span
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '120%' }}
                    transition={{ duration: 0.5 }}
                  />
                  <span className="relative">View Our Work</span>
                  <ArrowRight size={16} className="relative group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>

              <Link href="/about">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2 px-7 py-4 rounded-xl font-semibold text-sm"
                  style={{
                    background: 'var(--bg3)',
                    color: 'var(--rim)',
                    border: '1px solid var(--border2)',
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  About Us
                </motion.button>
              </Link>

              {/* Stats inline */}
              <div className="hidden lg:flex items-center gap-6 ml-4">
                {[['50+', 'Projects'], ['99%', 'Satisfaction']].map(([num, label]) => (
                  <div key={label}>
                    <div
                      className="font-display font-black text-xl"
                      style={{ color: 'var(--accent)', lineHeight: 1 }}
                    >
                      {num}
                    </div>
                    <div className="font-mono text-xs mt-0.5" style={{ color: 'var(--rimsoft)', opacity: 0.7 }}>
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* ── Bottom scroll indicator ───────────────────────── */}
      {phase >= 6 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-xs" style={{ color: 'var(--rimsoft)', opacity: 0.4, letterSpacing: '0.1em' }}>
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={16} style={{ color: 'var(--accent)', opacity: 0.6 }} />
          </motion.div>
        </motion.div>
      )}

      {/* ── Scrolling tech strip ──────────────────────────── */}
      
    </section>
  )
}
