'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Mail, Phone, ArrowRight } from 'lucide-react'
import { EASE_OUT_EXPO } from '@/lib/animations'
import Link from 'next/link'

export default function CTA() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden section-pad"
      style={{
        background: 'var(--bg)',
        borderTop: '1px solid var(--border)',
      }}
    >
      {/* Parallax background text */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden
      >
        <span
          className="font-display font-black whitespace-nowrap"
          style={{
            fontSize: 'clamp(8rem, 24vw, 24rem)',
            letterSpacing: '-0.08em',
            color: 'var(--rim)',
            opacity: 0.025,
          }}
        >
          LET'S BUILD
        </span>
      </motion.div>

      {/* Pulsing glow orb */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, rgba(241,90,36,0.08) 0%, transparent 70%)',
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 mb-8"
        >
          <span className="orange-rule" />
          <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>
            LET'S WORK TOGETHER
          </span>
          <span className="orange-rule" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8, ease: EASE_OUT_EXPO }}
          viewport={{ once: true }}
          className="font-display font-black mb-6"
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 6.5rem)',
            letterSpacing: '-0.05em',
            color: 'var(--rim)',
            lineHeight: 1,
          }}
        >
          Ready to build
          <br />
          <span style={{ color: 'var(--accent)' }}>something great?</span>
        </motion.h2>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: EASE_OUT_EXPO }}
          viewport={{ once: true }}
          className="text-lg leading-relaxed max-w-lg mx-auto mb-12"
          style={{ color: 'var(--rimsoft)' }}
        >
          Tell us about your project. We'll respond within 24 hours with ideas, a clear path, and no fluff.
        </motion.p>

        {/* Contact buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: EASE_OUT_EXPO }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.a
            href="mailto:services@vespineit.com"
            whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(241,90,36,0.4)' }}
            whileTap={{ scale: 0.96 }}
            className="group flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-white relative overflow-hidden"
            style={{ background: 'var(--accent)', fontFamily: 'var(--font-display)', fontSize: '0.95rem' }}
          >
            <motion.span
              className="absolute inset-0 bg-white/20"
              initial={{ x: '-100%' }}
              whileHover={{ x: '120%' }}
              transition={{ duration: 0.5 }}
            />
            <Mail size={18} className="relative" />
            <span className="relative">services@vespineit.com</span>
          </motion.a>

          <motion.a
            href="tel:+94787586563"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-sm"
            style={{
              background: 'var(--surface)',
              color: 'var(--rim)',
              border: '1px solid var(--border2)',
              fontFamily: 'var(--font-display)',
            }}
          >
            <Phone size={18} style={{ color: 'var(--accent)' }} />
            +94 78 758 6563
          </motion.a>
        </motion.div>

        {/* Quick nav links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6"
        >
          {[
            { href: '/about', label: 'About Us' },
            { href: '/products', label: 'Products' },
            { href: '/projects', label: 'Projects' },
            { href: '/careers', label: 'Join the Team' },
          ].map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-center gap-1 text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: 'var(--rimsoft)', fontFamily: 'var(--font-display)' }}
            >
              {link.label}
              <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" style={{ color: 'var(--accent)' }} />
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
