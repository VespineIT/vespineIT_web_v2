'use client'

import { motion } from 'framer-motion'

const ROW1 = [
  '✦ VISIONING', '✦ THINKING', '✦ CREATING', '✦ AUTOMATING',
  '✦ AI SOLUTIONS', '✦ CLOUD COMPUTING', '✦ MOBILE DEV',
  '✦ SOFTWARE DEV', '✦ IT CONSULTING', '✦ DIGITAL TRANSFORMATION',
]

const ROW2 = [
  '◈ COLOMBO', '◈ SRI LANKA', '◈ GLOBAL REACH', '◈ 50+ PROJECTS',
  '◈ 5+ YEARS', '◈ 99% SATISFACTION', '◈ ENTERPRISE GRADE',
  '◈ AGILE DELIVERY', '◈ OPEN SOURCE FIRST', '◈ SECURITY FIRST',
]

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items]
  return (
    <div className="overflow-hidden py-3" style={{ borderTop: '1px solid var(--border)' }}>
      <div className={`marquee-track ${reverse ? 'marquee-r' : 'marquee-l'} gap-0`}>
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="whitespace-nowrap font-display font-black text-sm px-8"
            style={{
              color: i % 6 === 0 ? 'var(--accent)' : 'var(--rimsoft)',
              opacity: i % 6 === 0 ? 0.8 : 0.25,
              letterSpacing: '0.04em',
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function MarqueeStrip() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="overflow-hidden"
      style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
    >
      <MarqueeRow items={ROW1} />
      <MarqueeRow items={ROW2} reverse />
    </motion.section>
  )
}
