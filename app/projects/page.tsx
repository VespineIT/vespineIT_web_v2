'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { EASE_OUT_EXPO, stagger, fadeUp } from '@/lib/animations'
import { ArrowUpRight } from 'lucide-react'

const CATS = ['All', 'AI Solutions', 'Mobile', 'Web Platform', 'Cloud']

const PROJECTS = [
  { title: 'NeuroAnalytics Dashboard', cat: 'AI Solutions', desc: 'Real-time BI platform with predictive ML models processing 50M+ data points daily across 8 enterprise clients.', tags: ['Python', 'TensorFlow', 'React', 'AWS'], stat: '50M+ daily events', year: '2024', color: '#F15A24' },
  { title: 'FleetTrack Mobile',         cat: 'Mobile',      desc: 'Cross-platform fleet management app with live GPS tracking, driver analytics, and automated compliance reporting.', tags: ['Flutter', 'Firebase', 'Node.js'], stat: '12K+ active users', year: '2024', color: '#C0A060' },
  { title: 'CloudVault Enterprise',     cat: 'Cloud',       desc: 'Multi-tenant SaaS document management with end-to-end encryption, automated compliance, and disaster recovery.', tags: ['AWS', 'Docker', 'React', 'MongoDB'], stat: '99.99% uptime', year: '2023', color: '#60A0C0' },
  { title: 'MediConnect Platform',      cat: 'Web Platform',desc: 'Healthcare appointment and telemedicine platform connecting 500+ doctors with patients across Sri Lanka.', tags: ['Next.js', 'TypeScript', 'MySQL', 'AWS'], stat: '500+ doctors', year: '2024', color: '#70C090' },
  { title: 'RetailAI Vision',           cat: 'AI Solutions',desc: 'Computer vision system for retail shelf analysis, inventory tracking, and automated restocking alerts in real-time.', tags: ['Python', 'OpenCV', 'TensorFlow', 'Docker'], stat: '98% accuracy', year: '2023', color: '#F15A24' },
  { title: 'LogiRoute Optimizer',       cat: 'Web Platform',desc: 'Smart logistics route optimization platform reducing delivery costs by 35% through proprietary ML algorithms.', tags: ['Python', 'React', 'PostgreSQL', 'AWS'], stat: '35% cost reduction', year: '2024', color: '#C0A060' },
]

export default function ProjectsPage() {
  const [cat, setCat] = useState('All')
  const filtered = cat === 'All' ? PROJECTS : PROJECTS.filter(p => p.cat === cat)

  return (
    <div className="min-h-screen pt-24" style={{ background: 'var(--bg)' }}>
      {/* Hero */}
      <section className="relative section-pad overflow-hidden blueprint-grid">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 60% at 80% 50%, rgba(241,90,36,0.05) 0%, transparent 65%)' }} />
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <span className="orange-rule" />
              <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>OUR WORK</span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="font-display font-black mb-6" style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', letterSpacing: '-0.05em', color: 'var(--rim)', lineHeight: 1 }}>
              Projects that<br /><span style={{ color: 'var(--accent)' }}>redefine possible.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg leading-relaxed max-w-xl" style={{ color: 'var(--rimsoft)' }}>
              A curated selection of our most impactful work — from AI-powered analytics to enterprise cloud platforms.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-8 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap gap-2">
            {CATS.map(c => (
              <motion.button
                key={c}
                onClick={() => setCat(c)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={{
                  background: cat === c ? 'var(--accent)' : 'var(--surface)',
                  color: cat === c ? '#fff' : 'var(--rimsoft)',
                  border: `1px solid ${cat === c ? 'var(--accent)' : 'var(--border)'}`,
                  fontFamily: 'var(--font-display)',
                }}
              >
                {c}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ delay: i * 0.06, duration: 0.5, ease: EASE_OUT_EXPO }}
                  className="group relative rounded-2xl border overflow-hidden cursor-pointer"
                  style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
                >
                  {/* Top color strip */}
                  <div className="h-0.5 w-full transition-all group-hover:h-1" style={{ background: p.color }} />

                  {/* Hover bg */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `${p.color}05` }} />

                  <div className="relative z-10 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="font-mono text-xs mb-1" style={{ color: 'var(--rimsoft)', opacity: 0.5 }}>{p.cat} · {p.year}</div>
                        <h3 className="font-display font-black text-xl" style={{ letterSpacing: '-0.03em', color: 'var(--rim)' }}>{p.title}</h3>
                      </div>
                      <motion.div animate={{ rotate: 0 }} whileHover={{ rotate: 45 }} className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowUpRight size={18} style={{ color: 'var(--accent)' }} />
                      </motion.div>
                    </div>

                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--rimsoft)' }}>{p.desc}</p>

                    <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4" style={{ background: `${p.color}15`, color: p.color }}>
                      {p.stat}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {p.tags.map(t => (
                        <span key={t} className="text-xs px-2.5 py-1 rounded-lg font-mono" style={{ background: 'var(--bg3)', color: 'var(--rimsoft)', border: '1px solid var(--border)' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
