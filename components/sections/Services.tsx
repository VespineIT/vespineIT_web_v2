'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Code2, Smartphone, Cloud, Sparkles, LineChart, ArrowUpRight } from 'lucide-react'
import { EASE_OUT_EXPO } from '@/lib/animations'

const SERVICES = [
  {
    icon: Code2,
    title: 'Software\nDevelopment',
    short: 'Custom web applications, APIs, and enterprise software built with modern frameworks. From MVP to production-scale.',
    tags: ['React', 'Node.js', 'TypeScript', 'Laravel'],
    span: 'col-span-1 md:col-span-2',
    large: true,
  },
  {
    icon: Sparkles,
    title: 'AI\nSolutions',
    short: 'Computer vision, NLP, predictive analytics — we build intelligent systems that learn, adapt, and deliver measurable business value.',
    tags: ['TensorFlow', 'PyTorch', 'LLMs', 'MLOps'],
    span: 'col-span-1 row-span-2',
    large: false,
  },
  {
    icon: Smartphone,
    title: 'Mobile\nDevelopment',
    short: 'Beautiful cross-platform apps with native performance and feel, built with Flutter and React Native.',
    tags: ['Flutter', 'Firebase', 'iOS', 'Android'],
    span: 'col-span-1',
    large: false,
  },
  {
    icon: Cloud,
    title: 'Cloud\nComputing',
    short: 'Scalable, resilient cloud infrastructure on AWS and beyond. We architect, migrate, and optimise.',
    tags: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    span: 'col-span-1',
    large: false,
  },
  {
    icon: LineChart,
    title: 'IT\nConsulting',
    short: 'Strategic technology advisory aligning digital transformation with business goals. Architecture reviews, roadmaps, and due diligence.',
    tags: ['Strategy', 'Architecture', 'Roadmaps'],
    span: 'col-span-1',
    large: false,
  },
]

function ServiceCard({ s, index }: { s: typeof SERVICES[0]; index: number }) {
  const [hover, setHover] = useState(false)
  const Icon = s.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.7, ease: EASE_OUT_EXPO }}
      viewport={{ once: true }}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      className={`group relative rounded-2xl border overflow-hidden p-7 md:p-8 flex flex-col ${s.span}`}
      style={{
        background: 'var(--surface)',
        borderColor: hover ? 'rgba(241,90,36,0.4)' : 'var(--border)',
        boxShadow: hover ? '0 0 30px rgba(241,90,36,0.08)' : 'none',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
        minHeight: s.large ? '220px' : '200px',
      }}
    >
      {/* Animated clip-path reveal background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'var(--accent-lo)' }}
        animate={{ clipPath: hover ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      />

      {/* Corner accent lines */}
      <div
        className="absolute top-0 right-0 w-0 h-px group-hover:w-12 transition-all duration-300"
        style={{ background: 'var(--accent)' }}
      />
      <div
        className="absolute top-0 right-0 w-px h-0 group-hover:h-12 transition-all duration-300"
        style={{ background: 'var(--accent)' }}
      />

      {/* Header */}
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-300"
          style={{ background: hover ? 'rgba(241,90,36,0.15)' : 'var(--bg3)' }}
        >
          <Icon
            size={20}
            style={{ color: hover ? 'var(--accent)' : 'var(--rimsoft)', transition: 'color 0.3s' }}
          />
        </div>
        <motion.div animate={{ rotate: hover ? 45 : 0, opacity: hover ? 1 : 0.3 }} transition={{ duration: 0.2 }}>
          <ArrowUpRight size={18} style={{ color: 'var(--accent)' }} />
        </motion.div>
      </div>

      {/* Title */}
      <h3
        className="font-display font-black mb-3 relative z-10 whitespace-pre-line"
        style={{
          fontSize: s.large ? 'clamp(1.5rem, 3vw, 2.2rem)' : 'clamp(1.2rem, 2.5vw, 1.5rem)',
          letterSpacing: '-0.04em',
          color: 'var(--rim)',
          lineHeight: 1.05,
        }}
      >
        {s.title}
      </h3>

      <p className="text-sm leading-relaxed mb-5 relative z-10 flex-1" style={{ color: 'var(--rimsoft)' }}>
        {s.short}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 relative z-10 mt-auto">
        {s.tags.map(tag => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-lg font-mono transition-colors duration-300"
            style={{
              background: hover ? 'rgba(241,90,36,0.12)' : 'var(--bg3)',
              color: hover ? 'var(--accent)' : 'var(--rimsoft)',
              border: `1px solid ${hover ? 'rgba(241,90,36,0.25)' : 'var(--border)'}`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section className="section-pad" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="orange-rule" />
              <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>
                SERVICES
              </span>
            </div>
            <h2
              className="font-display font-black"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '-0.04em', color: 'var(--rim)', lineHeight: 1.05 }}
            >
              How we<br />
              <span style={{ color: 'var(--accent)' }}>can help.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-xs text-sm leading-relaxed"
            style={{ color: 'var(--rimsoft)' }}
          >
            End-to-end digital services from strategy and design to development, deployment, and support.
          </motion.p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-auto">
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} s={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
