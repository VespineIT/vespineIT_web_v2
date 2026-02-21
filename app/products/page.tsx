'use client'

import { motion } from 'framer-motion'
import { Eye, Brain, Wand2, Zap, CheckCircle, ArrowRight } from 'lucide-react'
import { EASE_OUT_EXPO, stagger, fadeUp } from '@/lib/animations'

const PRODUCTS = [
  {
    icon: Eye,
    name: 'VespineVision',
    tag: 'Visioning',
    tagline: 'See Everything. Miss Nothing.',
    desc: 'Enterprise-grade data visualization and business intelligence suite. Transform raw data into actionable insight with real-time dashboards, custom reports, and AI-driven anomaly detection.',
    features: ['Real-time data streaming & visualization', 'Custom KPI dashboard builder', 'AI-powered anomaly detection', 'Multi-source data integration', 'Mobile-responsive reports', 'White-label options'],
    color: '#F15A24',
    status: 'Available',
    statusColor: '#22C55E',
  },
  {
    icon: Brain,
    name: 'VespineMind',
    tag: 'Thinking',
    tagline: 'Predictions that Power Decisions.',
    desc: 'Cognitive analytics platform bringing ML power to your business. Demand forecasting, churn prediction, segmentation — VespineMind turns patterns into profit.',
    features: ['ML model training & deployment', 'Demand and revenue forecasting', 'Customer behavior analysis', 'Natural language query interface', 'AutoML for non-technical teams', 'API-first architecture'],
    color: '#C0A060',
    status: 'Available',
    statusColor: '#22C55E',
  },
  {
    icon: Wand2,
    name: 'VespineCreate',
    tag: 'Creating',
    tagline: 'Ideas Into Reality, Instantly.',
    desc: 'Generative AI creative suite for businesses. Create marketing assets, videos, audio, and branded content at scale — all aligned with your brand guidelines.',
    features: ['Brand-consistent image generation', 'AI video scripts & storyboards', 'Audio and music generation', 'Content localization at scale', 'Brand style guide training', 'Batch generation workflows'],
    color: '#60A0C0',
    status: 'Beta',
    statusColor: '#F15A24',
  },
  {
    icon: Zap,
    name: 'VespineFlow',
    tag: 'Automating',
    tagline: 'Automate the Ordinary. Amplify the Extraordinary.',
    desc: 'Intelligent process automation. Connect your apps, automate repetitive workflows, let your team focus on what matters — with enterprise security built in.',
    features: ['No-code workflow builder', '500+ app integrations', 'AI-powered document processing', 'Custom approval workflows', 'Real-time process monitoring', 'Enterprise SSO & compliance'],
    color: '#70C090',
    status: 'Coming Soon',
    statusColor: '#6B7280',
  },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen pt-24" style={{ background: 'var(--bg)' }}>
      {/* Hero */}
      <section className="relative section-pad overflow-hidden blueprint-grid">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(241,90,36,0.04) 0%, transparent 65%)' }} />
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <span className="orange-rule" />
              <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>OUR PRODUCTS</span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="font-display font-black mb-6" style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', letterSpacing: '-0.05em', color: 'var(--rim)', lineHeight: 1 }}>
              The Vespine<br /><span style={{ color: 'var(--accent)' }}>product suite.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg leading-relaxed max-w-xl" style={{ color: 'var(--rimsoft)' }}>
              Four intelligent products covering the full spectrum of business intelligence — from data ingestion to decision automation.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Products */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {PRODUCTS.map((p, i) => {
            const Icon = p.icon
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: EASE_OUT_EXPO }}
                viewport={{ once: true }}
                className="rounded-3xl border overflow-hidden"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Info */}
                  <div className="p-8 lg:p-12">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${p.color}18` }}>
                        <Icon size={24} style={{ color: p.color }} />
                      </div>
                      <span
                        className="text-xs font-mono px-3 py-1 rounded-full"
                        style={{ background: `${p.statusColor}18`, color: p.statusColor, border: `1px solid ${p.statusColor}30` }}
                      >
                        {p.status}
                      </span>
                    </div>

                    <div className="font-mono text-xs mb-2" style={{ color: 'var(--rimsoft)', opacity: 0.5 }}>{p.tag}</div>
                    <h2 className="font-display font-black mb-2" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.04em', color: 'var(--rim)' }}>
                      {p.name}
                    </h2>
                    <p className="font-semibold mb-4 text-base" style={{ color: p.color }}>{p.tagline}</p>
                    <p className="leading-relaxed text-sm mb-8" style={{ color: 'var(--rimsoft)' }}>{p.desc}</p>

                    <motion.button
                      whileHover={{ scale: 1.03, boxShadow: `0 0 20px ${p.color}30` }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
                      style={{ background: p.color, color: '#000', fontFamily: 'var(--font-display)' }}
                    >
                      Learn More <ArrowRight size={15} />
                    </motion.button>
                  </div>

                  {/* Features */}
                  <div className="p-8 lg:p-12 flex flex-col justify-center" style={{ background: 'var(--bg2)', borderLeft: '1px solid var(--border)' }}>
                    <div className="font-mono text-xs mb-6" style={{ color: 'var(--rimsoft)', opacity: 0.5 }}>KEY FEATURES</div>
                    <ul className="space-y-3">
                      {p.features.map((f, fi) => (
                        <motion.li
                          key={f}
                          initial={{ opacity: 0, x: 10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: fi * 0.07 }}
                          viewport={{ once: true }}
                          className="flex items-center gap-3 text-sm"
                          style={{ color: 'var(--rimsoft)' }}
                        >
                          <CheckCircle size={15} style={{ color: p.color, flexShrink: 0 }} />
                          {f}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
