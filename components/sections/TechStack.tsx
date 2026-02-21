'use client'

import { motion } from 'framer-motion'
import { EASE_OUT_EXPO } from '@/lib/animations'

const GROUPS = [
  {
    label: 'Languages',
    color: '#F15A24',
    items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'C#', 'Dart'],
  },
  {
    label: 'Frontend & Mobile',
    color: '#C0A060',
    items: ['React', 'Next.js', 'Angular', 'Flutter', 'Tailwind CSS', 'React Native'],
  },
  {
    label: 'Backend & Databases',
    color: '#60A0C0',
    items: ['Node.js', 'Laravel', 'MySQL', 'MongoDB', 'Firebase', 'PostgreSQL'],
  },
  {
    label: 'Cloud · AI · DevOps',
    color: '#70C090',
    items: ['AWS', 'Docker', 'TensorFlow', 'Kubernetes', 'PyTorch', 'GitHub Actions'],
  },
]

function TechPill({ label, color, delay }: { label: string; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: EASE_OUT_EXPO }}
      viewport={{ once: true }}
      whileHover={{
        y: -3,
        borderColor: color,
        boxShadow: `0 6px 20px ${color}25`,
        color: color,
      }}
      className="px-4 py-2 rounded-xl text-sm font-medium cursor-default transition-colors"
      style={{
        background: 'var(--bg3)',
        color: 'var(--rimsoft)',
        border: '1px solid var(--border)',
        fontFamily: 'var(--font-body)',
      }}
    >
      {label}
    </motion.div>
  )
}

export default function TechStack() {
  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}
    >
      {/* Decorative large text behind */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden
      >
        <span
          className="font-display font-black"
          style={{
            fontSize: 'clamp(8rem, 22vw, 22rem)',
            color: 'var(--rim)',
            opacity: 0.018,
            letterSpacing: '-0.08em',
            whiteSpace: 'nowrap',
          }}
        >
          TECH
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="orange-rule" />
            <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>
              TECH STACK
            </span>
            <span className="orange-rule" />
          </div>
          <h2
            className="font-display font-black mb-4"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '-0.04em', color: 'var(--rim)', lineHeight: 1.05 }}
          >
            Built with the<br />
            <span style={{ color: 'var(--accent)' }}>best tools.</span>
          </h2>
          <p className="max-w-md mx-auto text-sm" style={{ color: 'var(--rimsoft)' }}>
            We stay ahead of the curve — always choosing the right tool for the job, not the trendy one.
          </p>
        </motion.div>

        {/* Tech groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GROUPS.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: gi * 0.1, duration: 0.6, ease: EASE_OUT_EXPO }}
              viewport={{ once: true }}
              className="rounded-2xl p-6 border"
              style={{
                background: 'var(--surface)',
                borderColor: 'var(--border)',
              }}
            >
              {/* Category label */}
              <div className="flex items-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full" style={{ background: group.color }} />
                <span
                  className="font-mono text-xs uppercase tracking-widest"
                  style={{ color: group.color, opacity: 0.9 }}
                >
                  {group.label}
                </span>
              </div>

              {/* Pills */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((item, ii) => (
                  <TechPill
                    key={item}
                    label={item}
                    color={group.color}
                    delay={gi * 0.05 + ii * 0.04}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 py-5 text-center rounded-2xl border"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <span className="font-mono text-xs" style={{ color: 'var(--rimsoft)', opacity: 0.5 }}>
            + many more — we evaluate and adopt the best tool for every unique challenge.
          </span>
        </motion.div>
      </div>
    </section>
  )
}
