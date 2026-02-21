'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { EASE_OUT_EXPO } from '@/lib/animations'

function CountUp({ to, suffix = '', duration = 1800 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const start = Date.now()
    const step = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(Math.floor(eased * to))
      if (progress < 1) requestAnimationFrame(step)
      else setVal(to)
    }
    requestAnimationFrame(step)
  }, [inView, to, duration])

  return <span ref={ref}>{val}{suffix}</span>
}

const STATS = [
  { number: 50, suffix: '+', label: 'Projects Delivered', sub: 'Across 12+ countries worldwide' },
  { number: 5,  suffix: '+', label: 'Years of Mastery',   sub: 'Building enterprise software' },
  { number: 30, suffix: '+', label: 'Expert Engineers',   sub: 'Senior specialists in-house' },
  { number: 99, suffix: '%', label: 'Client Satisfaction',sub: 'Verified project reviews' },
]

export default function Stats() {
  return (
    <section className="section-pad relative overflow-hidden dot-pattern" style={{ background: 'var(--bg)' }}>
      {/* Orange accent line left */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-24 rounded-full"
        style={{ background: 'var(--accent)' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="orange-rule" />
          <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>
            BY THE NUMBERS
          </span>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px"
          style={{ background: 'var(--border)' }}
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: EASE_OUT_EXPO }}
              viewport={{ once: true }}
              className="group relative p-8 lg:p-10 flex flex-col gap-2 overflow-hidden"
              style={{ background: 'var(--bg)' }}
            >
              {/* Hover fill */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'var(--accent-lo)' }}
              />

              {/* Number */}
              <div
                className="font-display font-black relative z-10"
                style={{
                  fontSize: 'clamp(2.8rem, 6vw, 5rem)',
                  lineHeight: 1,
                  letterSpacing: '-0.06em',
                  color: 'var(--accent)',
                }}
              >
                <CountUp to={s.number} suffix={s.suffix} />
              </div>

              <div
                className="font-display font-bold text-base relative z-10"
                style={{ color: 'var(--rim)', letterSpacing: '-0.02em' }}
              >
                {s.label}
              </div>
              <div
                className="font-mono text-xs relative z-10"
                style={{ color: 'var(--rimsoft)', opacity: 0.6, lineHeight: 1.5 }}
              >
                {s.sub}
              </div>

              {/* Orange corner accent */}
              <div
                className="absolute top-0 right-0 w-px h-12 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'var(--accent)' }}
              />
              <div
                className="absolute top-0 right-0 w-12 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'var(--accent)' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
