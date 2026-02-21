'use client'

import { motion } from 'framer-motion'
import { EASE_OUT_EXPO, stagger, fadeUp } from '@/lib/animations'
import { ArrowRight, MapPin, Clock, Briefcase } from 'lucide-react'

const PERKS = [
  { emoji: '🚀', title: 'Latest Tech',      desc: 'Work with bleeding-edge tools and AI frameworks' },
  { emoji: '🌍', title: 'Remote Friendly',   desc: 'Flexible work from anywhere arrangements'       },
  { emoji: '📚', title: 'Learning Budget',   desc: 'Annual allowance for courses and conferences'   },
  { emoji: '💪', title: 'Health Coverage',   desc: 'Comprehensive wellness & health benefits'       },
  { emoji: '⚡', title: 'Fast Growth',       desc: 'Rapidly scaling company with real impact'       },
  { emoji: '🎯', title: 'Ownership Culture', desc: 'You own your work — decisions matter here'      },
]

const JOBS = [
  { title: 'Senior Full-Stack Engineer', dept: 'Engineering',    loc: 'Colombo / Remote',  type: 'Full-time', level: 'Senior',   stack: ['React', 'Node.js', 'TypeScript', 'AWS'] },
  { title: 'AI/ML Engineer',            dept: 'AI Solutions',   loc: 'Colombo / Remote',  type: 'Full-time', level: 'Mid–Sr',   stack: ['Python', 'TensorFlow', 'PyTorch', 'AWS'] },
  { title: 'Flutter Mobile Developer',  dept: 'Mobile',         loc: 'Colombo / Hybrid',  type: 'Full-time', level: 'Mid',      stack: ['Flutter', 'Dart', 'Firebase'] },
  { title: 'Cloud Solutions Architect', dept: 'Cloud',          loc: 'Remote',            type: 'Full-time', level: 'Senior',   stack: ['AWS', 'Docker', 'Kubernetes', 'Terraform'] },
  { title: 'Product Designer',          dept: 'Design',         loc: 'Colombo / Remote',  type: 'Full-time', level: 'Mid',      stack: ['Figma', 'Prototyping', 'Design Systems'] },
]

export default function CareersPage() {
  return (
    <div className="min-h-screen pt-24" style={{ background: 'var(--bg)' }}>
      {/* Hero */}
      <section className="relative section-pad overflow-hidden blueprint-grid">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 50% 60% at 30% 50%, rgba(241,90,36,0.05) 0%, transparent 65%)' }} />
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <span className="orange-rule" />
              <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>CAREERS</span>
            </motion.div>
            <motion.h1 variants={fadeUp} className="font-display font-black mb-6" style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', letterSpacing: '-0.05em', color: 'var(--rim)', lineHeight: 1 }}>
              Build the future<br /><span style={{ color: 'var(--accent)' }}>with us.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg leading-relaxed max-w-xl" style={{ color: 'var(--rimsoft)' }}>
              We're looking for exceptional engineers, designers, and strategists who want to build technology that matters.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="section-pad" style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="orange-rule" />
              <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>WHY VESPINE IT</span>
            </div>
            <h2 className="font-display font-black" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.04em', color: 'var(--rim)' }}>
              Where great work happens
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PERKS.map((pk, i) => (
              <motion.div
                key={pk.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: EASE_OUT_EXPO }}
                viewport={{ once: true }}
                className="group flex items-start gap-4 p-6 rounded-2xl border transition-colors"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <span className="text-3xl">{pk.emoji}</span>
                <div>
                  <h3 className="font-display font-bold text-base mb-1" style={{ color: 'var(--rim)' }}>{pk.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--rimsoft)' }}>{pk.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="section-pad" style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="orange-rule" />
              <span className="font-mono text-xs" style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}>OPEN ROLES</span>
            </div>
            <h2 className="font-display font-black" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '-0.04em', color: 'var(--rim)' }}>
              {JOBS.length} positions open now
            </h2>
          </motion.div>

          <div className="flex flex-col gap-4">
            {JOBS.map((job, i) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: EASE_OUT_EXPO }}
                viewport={{ once: true }}
                className="group p-6 rounded-2xl border cursor-pointer overflow-hidden relative transition-all duration-300"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'var(--accent-lo)' }} />
                <div className="absolute inset-y-0 left-0 w-0.5 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'var(--accent)' }} />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="font-display font-black text-xl" style={{ letterSpacing: '-0.03em', color: 'var(--rim)' }}>{job.title}</h3>
                      <span
                        className="text-xs font-mono px-2.5 py-1 rounded-full"
                        style={{ background: 'var(--accent-lo)', color: 'var(--accent)', border: '1px solid rgba(241,90,36,0.3)' }}
                      >
                        {job.level}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono mb-3" style={{ color: 'var(--rimsoft)', opacity: 0.7 }}>
                      <span className="flex items-center gap-1.5"><Briefcase size={12} style={{ color: 'var(--accent)' }} />{job.dept}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={12} />{job.loc}</span>
                      <span className="flex items-center gap-1.5"><Clock size={12} />{job.type}</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {job.stack.map(t => (
                        <span key={t} className="text-xs px-2.5 py-1 rounded-lg font-mono" style={{ background: 'var(--bg3)', color: 'var(--rimsoft)', border: '1px solid var(--border)' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <motion.div
                    className="flex items-center gap-2 text-sm font-semibold"
                    style={{ color: 'var(--accent)', fontFamily: 'var(--font-display)' }}
                    whileHover={{ x: 4 }}
                  >
                    Apply Now <ArrowRight size={15} />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Open application */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 p-8 rounded-2xl text-center border"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <h3 className="font-display font-black text-2xl mb-3" style={{ color: 'var(--rim)', letterSpacing: '-0.03em' }}>
              Don't see the right role?
            </h3>
            <p className="mb-6 text-sm" style={{ color: 'var(--rimsoft)' }}>
              We're always looking for exceptional people. Send your details and we'll reach out when the perfect opportunity arises.
            </p>
            <motion.a
              href="mailto:services@vespineit.com"
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(241,90,36,0.3)' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold text-white"
              style={{ background: 'var(--accent)', fontFamily: 'var(--font-display)' }}
            >
              Send Open Application <ArrowRight size={15} />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
