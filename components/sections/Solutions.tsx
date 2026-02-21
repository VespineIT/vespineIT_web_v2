'use client'

import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, Brain, Wand2, Zap } from 'lucide-react'
import { EASE_OUT_EXPO } from '@/lib/animations'
import { useScramble } from '@/hooks/useScramble'

const SOLUTIONS = [
  {
    num: '01',
    icon: Eye,
    title: 'VISIONING',
    tagline: 'See everything that matters.',
    desc: 'Comprehensive data visualization and sensing systems that turn raw signals into crystal-clear business intelligence. IoT to C-suite dashboards — we make the invisible visible.',
    points: ['Real-time data pipelines', 'Custom BI dashboards', 'IoT sensor integration', 'Data lake architecture', 'Anomaly detection AI'],
    color: '#F15A24',
  },
  {
    num: '02',
    icon: Brain,
    title: 'THINKING',
    tagline: 'Intelligence without boundaries.',
    desc: 'Cognitive computing and ML systems that analyze patterns, predict outcomes, and surface insights at machine speed. We build minds that learn, adapt, and scale.',
    points: ['Predictive ML models', 'NLP & text intelligence', 'Computer vision systems', 'Recommendation engines', 'AutoML pipelines'],
    color: '#C0A060',
  },
  {
    num: '03',
    icon: Wand2,
    title: 'CREATING',
    tagline: 'Generation without limits.',
    desc: 'Harness generative AI to produce content, design, video and experiences at unprecedented scale. Creative solutions that amplify human imagination rather than replacing it.',
    points: ['Generative AI integration', 'Brand-consistent content', 'Video & audio generation', 'Design automation tools', 'White-label AI products'],
    color: '#60A0C0',
  },
  {
    num: '04',
    icon: Zap,
    title: 'AUTOMATING',
    tagline: 'Streamline. Scale. Succeed.',
    desc: 'End-to-end workflow automation eliminating bottlenecks, reducing errors, and freeing your team to focus on work that actually moves the needle. Ship 10× faster.',
    points: ['No-code workflow builder', '500+ app integrations', 'Document intelligence', 'RPA implementation', 'CI/CD pipeline setup'],
    color: '#70C090',
  },
]

// 3D tilt card wrapper
function TiltCard({
  children,
  className = '',
  style = {},
  onClick, // ✅ Added onClick here
}: {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  onClick?: () => void // ✅ Added onClick type definition here
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: '50%', gy: '50%' })

  const onMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({ x: (0.5 - py) * 10, y: (px - 0.5) * 10, gx: `${px * 100}%`, gy: `${py * 100}%` })
  }, [])

  const onLeave = useCallback(() => {
    setTilt({ x: 0, y: 0, gx: '50%', gy: '50%' })
  }, [])

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick} // ✅ Passed onClick to the DOM element
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      style={{ transformStyle: 'preserve-3d', perspective: 800, ...style }}
      className={className}
    >
      {/* Dynamic shine */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${tilt.gx} ${tilt.gy}, rgba(241,90,36,0.06) 0%, transparent 60%)`,
        }}
      />
      {children}
    </motion.div>
  )
}

function SolutionCard({ s, active, onClick }: { s: typeof SOLUTIONS[0]; active: boolean; onClick: () => void }) {
  const scrambled = useScramble(s.title, active, 22)
  const Icon = s.icon

  return (
    <TiltCard
      className={`group relative rounded-2xl border overflow-hidden cursor-pointer transition-all duration-300 ${active ? 'col-span-1 md:col-span-2' : ''}`}
      style={{
        background: 'var(--surface)',
        borderColor: active ? s.color : 'var(--border)',
        boxShadow: active ? `0 0 40px ${s.color}20` : 'none',
      }}
      onClick={onClick}
    >
      {/* Top color bar */}
      <div
        className="h-0.5 w-full transition-all duration-300"
        style={{ background: active ? s.color : 'var(--border)' }}
      />

      <div className="relative z-20 p-6 md:p-8">
        {/* Header row */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center transition-colors"
              style={{ background: active ? `${s.color}20` : 'var(--bg3)' }}
            >
              <Icon size={20} style={{ color: active ? s.color : 'var(--rimsoft)' }} />
            </div>
            <span
              className="font-mono text-xs"
              style={{ color: active ? s.color : 'var(--rimsoft)', opacity: 0.6 }}
            >
              {s.num}
            </span>
          </div>

          {/* Active indicator */}
          <motion.div
            animate={{ scale: active ? 1 : 0, opacity: active ? 1 : 0 }}
            className="w-2 h-2 rounded-full"
            style={{ background: s.color }}
          />
        </div>

        {/* Title scramble */}
        <h3
          className="font-display font-black mb-2 transition-all"
          style={{
            fontSize: 'clamp(1.3rem, 3vw, 1.9rem)',
            letterSpacing: '-0.04em',
            color: 'var(--rim)',
          }}
        >
          {scrambled}
        </h3>

        <p
          className="font-semibold mb-4 text-sm"
          style={{ color: active ? s.color : 'var(--rimsoft)', opacity: active ? 1 : 0.7 }}
        >
          {s.tagline}
        </p>

        {/* Expanded content */}
        <AnimatePresence>
          {active && (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              style={{ overflow: 'hidden' }}
            >
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--rimsoft)' }}>
                {s.desc}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {s.points.map((pt, i) => (
                  <motion.li
                    key={pt}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-2 text-xs font-mono"
                    style={{ color: 'var(--rimsoft)', opacity: 0.8 }}
                  >
                    <span style={{ color: s.color }}>▸</span>
                    {pt}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </TiltCard>
  )
}

export default function Solutions() {
  const [active, setActive] = useState<number | null>(0)

  return (
    <section
      className="section-pad relative"
      style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}
    >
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
                CORE SOLUTIONS
              </span>
            </div>
            <h2
              className="font-display font-black"
              style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', letterSpacing: '-0.04em', color: 'var(--rim)', lineHeight: 1.05 }}
            >
              Four pillars.<br />
              <span style={{ color: 'var(--accent)' }}>One vision.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-xs text-sm"
            style={{ color: 'var(--rimsoft)' }}
          >
            Click a card to explore each solution area in depth.
          </motion.p>
        </div>

        {/* Cards grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {SOLUTIONS.map((s, i) => (
            <SolutionCard
              key={s.num}
              s={s}
              active={active === i}
              onClick={() => setActive(active === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}