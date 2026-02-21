'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'

const COLS = [
  {
    heading: 'Company',
    links: [
      { href: '/about',    label: 'About Us'   },
      { href: '/products', label: 'Products'   },
      { href: '/projects', label: 'Projects'   },
      { href: '/careers',  label: 'Careers'    },
    ],
  },
  {
    heading: 'Services',
    links: [
      { href: '#', label: 'Software Dev'    },
      { href: '#', label: 'Mobile Dev'      },
      { href: '#', label: 'Cloud Computing' },
      { href: '#', label: 'AI Solutions'    },
      { href: '#', label: 'IT Consulting'   },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { href: '#', label: 'Privacy Policy'  },
      { href: '#', label: 'Terms of Service'},
    ],
  },
]

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}
    >
      {/* Giant watermark */}
      <div
        className="absolute inset-x-0 bottom-0 flex items-end justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden
      >
        <span
          className="font-display font-black leading-none"
          style={{
            fontSize: 'clamp(6rem, 20vw, 18rem)',
            color: 'var(--rim)',
            opacity: 0.025,
            letterSpacing: '-0.06em',
            whiteSpace: 'nowrap',
            transform: 'translateY(15%)',
          }}
        >
          VESPINEIT
        </span>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Top row */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-6 group">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-display font-black"
                style={{ background: 'var(--accent)' }}
              >
                V
              </div>
              <span className="font-display font-black text-2xl" style={{ color: 'var(--rim)', letterSpacing: '-0.04em' }}>
                Vespine<span style={{ color: 'var(--accent)' }}>IT</span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed mb-8 max-w-xs" style={{ color: 'var(--rimsoft)' }}>
              Transforming business through cutting-edge technology and innovative digital solutions. Colombo's premier digital transformation studio.
            </p>

            <div className="flex flex-col gap-3">
              {[
                { icon: Mail, label: 'services@vespineit.com', href: 'mailto:services@vespineit.com' },
                { icon: Phone, label: '+94 78 758 6563', href: 'tel:+94787586563' },
                { icon: MapPin, label: 'Colombo, Sri Lanka', href: '#' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-2.5 text-sm transition-opacity hover:opacity-70 group"
                  style={{ color: 'var(--rimsoft)' }}
                >
                  <Icon size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {COLS.map(col => (
            <div key={col.heading}>
              <div className="font-mono text-xs uppercase tracking-widest mb-5" style={{ color: 'var(--accent)' }}>
                {col.heading}
              </div>
              <ul className="flex flex-col gap-3">
                {col.links.map(link => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-1 text-sm transition-opacity hover:opacity-70"
                      style={{ color: 'var(--rimsoft)' }}
                    >
                      {link.label}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ color: 'var(--accent)' }}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <p className="text-xs font-mono" style={{ color: 'var(--rimsoft)', opacity: 0.6 }}>
            © 2025 VESPINE IT — ALL RIGHTS RESERVED
          </p>
          <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--rimsoft)', opacity: 0.5 }}>
            <span className="font-mono">CRAFTED IN</span>
            <span style={{ color: 'var(--accent)', fontSize: '1rem' }}>♥</span>
            <span className="font-mono">COLOMBO</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
