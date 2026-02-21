'use client'

import { motion } from 'framer-motion'
import { EASE_OUT_EXPO, stagger, fadeUp } from '@/lib/animations'

const VALUES = [
  { n: '01', title: 'Innovation First', body: 'We embrace emerging technologies and push boundaries to deliver solutions that position our clients years ahead of the curve.' },
  { n: '02', title: 'Human-Centered', body: 'Technology must serve people. Every solution we build prioritizes experience, accessibility, and real-world impact over clever abstraction.' },
  { n: '03', title: 'Radical Transparency', body: 'Open communication on timelines, challenges, and opportunities. No surprises — just honest, direct partnership built on trust.' },
  { n: '04', title: 'Relentless Quality', body: 'We sweat every detail. From system architecture to pixel-perfect interfaces, excellence is our baseline — not our aspiration.' },
]

const TEAM = [
  { name: 'Ashan Perera',    role: 'CEO & Founder',  spec: 'Strategy & AI',       init: 'AP' },
  { name: 'Dilshan Silva',   role: 'CTO',             spec: 'Cloud Architecture', init: 'DS' },
  { name: 'Nadeesha W.',     role: 'Head of Design',  spec: 'UX & Product',       init: 'NW' },
  { name: 'Kasun Fernando',  role: 'Lead Engineer',   spec: 'Full-Stack Dev',     init: 'KF' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24" style={{ background: 'var(--bg)' }}>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative section-pad overflow-hidden blueprint-grid">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 70% at 20% 50%, rgba(241,90,36,0.05) 0%, transparent 65%)' }}
        />

        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <span className="orange-rule" />
              <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>
                ABOUT VESPINE IT
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-display font-black mb-8"
              style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', letterSpacing: '-0.05em', color: 'var(--rim)', lineHeight: 1 }}
            >
              We build what<br />
              <span style={{ color: 'var(--accent)' }}>others dream.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg leading-relaxed max-w-xl"
              style={{ color: 'var(--rimsoft)' }}
            >
              Vespine IT is a technology company obsessed with digital transformation.
              Founded in Colombo, Sri Lanka, we partner with forward-thinking organizations
              globally to turn complex challenges into elegant, scalable digital products.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Mission ──────────────────────────────────────────── */}
      <section className="section-pad" style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Animated logo sculpture */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              viewport={{ once: true }}
              className="aspect-square rounded-3xl relative flex items-center justify-center border"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              {/* Orbiting rings */}
              {[0, 1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  className="absolute rounded-full border"
                  style={{
                    inset: `${i * 14}%`,
                    borderColor: i % 2 === 0 ? 'rgba(241,90,36,0.3)' : 'rgba(241,90,36,0.1)',
                  }}
                  animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                  transition={{ duration: 12 + i * 4, repeat: Infinity, ease: 'linear' }}
                />
              ))}

              {/* Center V */}
              <div
                className="relative z-10 w-20 h-20 rounded-2xl flex items-center justify-center font-display font-black text-4xl text-white"
                style={{ background: 'var(--accent)', boxShadow: '0 0 40px rgba(241,90,36,0.5)' }}
              >
                V
              </div>

              {/* Floating nodes */}
              {[
                { top: '18%', left: '18%' },
                { top: '18%', right: '18%' },
                { bottom: '18%', left: '18%' },
                { bottom: '18%', right: '18%' },
              ].map((pos, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-3 rounded-full"
                  style={{ ...pos, background: 'var(--accent)', opacity: 0.6 }}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0.9, 0.4] }}
                  transition={{ duration: 2 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
                />
              ))}
            </motion.div>

            {/* Mission text */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="orange-rule" />
                <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>
                  OUR MISSION
                </span>
              </div>
              <h2
                className="font-display font-black mb-6"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.04em', color: 'var(--rim)' }}
              >
                Democratizing world-class technology.
              </h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--rimsoft)' }}>
                To make enterprise-grade AI, cloud, and software solutions accessible to businesses
                of every scale — not just Fortune 500s.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--rimsoft)' }}>
                Based in Colombo with a global mindset, we bring world-class technical expertise
                with the agility and dedication of a true partner. We don't just deliver code —
                we deliver outcomes.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────── */}
      <section className="section-pad" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="orange-rule" />
              <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>CORE VALUES</span>
            </div>
            <h2 className="font-display font-black" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.04em', color: 'var(--rim)' }}>
              What drives us
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: 'var(--border)' }}>
            {VALUES.map((v, i) => (
              <motion.div
                key={v.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 relative overflow-hidden transition-colors duration-300"
                style={{ background: 'var(--bg)' }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'var(--accent-lo)' }} />
                <div
                  className="font-display font-black text-5xl mb-4 relative z-10"
                  style={{ color: 'var(--rim)', opacity: 0.08, letterSpacing: '-0.06em' }}
                >
                  {v.n}
                </div>
                <h3
                  className="font-display font-black text-2xl mb-3 relative z-10"
                  style={{ letterSpacing: '-0.03em', color: 'var(--rim)' }}
                >
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed relative z-10" style={{ color: 'var(--rimsoft)' }}>{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ─────────────────────────────────────────────── */}
      <section className="section-pad" style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <span className="orange-rule" />
              <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>THE TEAM</span>
            </div>
            <h2 className="font-display font-black" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '-0.04em', color: 'var(--rim)' }}>
              People behind the work
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TEAM.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group rounded-2xl border p-6 overflow-hidden relative"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'var(--accent-lo)' }} />
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center font-display font-black text-xl text-white mb-4 relative z-10"
                  style={{ background: 'var(--accent)', boxShadow: '0 0 20px rgba(241,90,36,0.3)' }}
                >
                  {m.init}
                </div>
                <h3 className="font-display font-bold text-base mb-1 relative z-10" style={{ color: 'var(--rim)' }}>{m.name}</h3>
                <div className="font-mono text-xs mb-1 relative z-10" style={{ color: 'var(--accent)' }}>{m.role}</div>
                <div className="font-mono text-xs relative z-10" style={{ color: 'var(--rimsoft)', opacity: 0.6 }}>{m.spec}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
