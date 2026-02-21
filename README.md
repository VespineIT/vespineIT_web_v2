# Vespine IT v2 — "VOID FORGE" Edition

## 🚀 Quick Start

```bash
# 1. Enter directory
cd vespine-v2

# 2. Install
npm install

# 3. Dev server
npm run dev

# → http://localhost:3000
```

---

## 📁 File Structure

```
vespine-v2/
│
├── app/
│   ├── layout.tsx              # Root layout — ThemeProvider + CustomCursor + PageTransition
│   ├── page.tsx                # Home (all sections composed here)
│   ├── globals.css             # Design system: CSS vars, Syne+Outfit fonts, grain, all utilities
│   ├── about/page.tsx          # About page with orbital logo animation + team
│   ├── careers/page.tsx        # Careers with perks grid + animated job listings
│   ├── products/page.tsx       # Product suite: VespineVision/Mind/Create/Flow
│   └── projects/page.tsx       # Portfolio with category filter + animated cards
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx              # Sticky nav, scroll-aware, dark/light toggle, mobile menu
│   │   ├── Footer.tsx              # Footer with giant "VESPINEIT" watermark
│   │   ├── CustomCursor.tsx        # Glowing orange morphing cursor ring
│   │   └── PageTransitionOverlay.tsx  # Full-screen orange wipe on route change
│   │
│   ├── three/
│   │   └── HeroScene.tsx           # Three.js: torus knot + glow shells + 2800 particles
│   │
│   └── sections/
│       ├── Hero.tsx                # Character-by-character reveal + typewriter + 3D scene
│       ├── MarqueeStrip.tsx        # Double infinite marquee strip
│       ├── Stats.tsx               # Animated count-up numbers with hover reveals
│       ├── Solutions.tsx           # 4-pillar cards with 3D tilt + scramble text + expand
│       ├── Services.tsx            # Bento grid with clip-path hover reveals
│       ├── TechStack.tsx           # Tech pill grid with hover glow
│       └── CTA.tsx                 # Parallax dramatic contact section
│
├── hooks/
│   ├── useScramble.ts          # Hacker text decode animation hook
│   └── useMagnet.ts            # Magnetic button hover effect hook
│
├── lib/
│   └── animations.ts           # Shared Framer Motion variants + easing constants
│
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## ✨ Animation Features

### Hero
- **Three.js Scene** — rotating torus knot (p=3, q=2) with 4 glow shell layers, 2800 floating particles (orange + white), mouse parallax camera, pulsing wireframe opacity, two orbital rings
- **Character Reveal** — each character of "VESPINE IT" slides up from behind a clip-path mask with 40ms stagger
- **SVG Underline** — animated path stroke draw after name reveals
- **Typewriter** — sub-headline types out character-by-character
- **Scroll marquee** — infinite tech stack strip

### Page Transitions
- **Orange wipe overlay** — full-screen #F15A24 panel sweeps in/out between pages showing page name
- **Content fade** — page content fades + slides + blurs in/out with AnimatePresence

### Sections
- **Stats** — count-up animation triggered on scroll-into-view, hover reveals orange background
- **Solutions** — 3D card tilt (rotateX/Y), text scramble on activation, AnimatePresence expand
- **Services** — clip-path reveal from bottom on hover, corner accent lines animate
- **TechStack** — pills animate in with scale + stagger, hover glow matches category color
- **CTA** — parallax background text, pulsing glow orb

### Cursor
- Small orange filled dot (fast spring, 700 stiffness)
- Larger ring (soft spring, 150 stiffness) — morphs on hover: bigger, brighter, full ring

---

## 🎨 Design System

### Color
- **Accent:** `#F15A24` (the only color that matters)
- **Void dark BG:** `#050507`
- **Light BG:** `#F5F3EF` (warm off-white)

### Typography
- **Display:** `Syne` 800 weight — geometric, distinctive, tech-forward
- **Body:** `Outfit` 300–500 — refined, clean
- **Mono:** `JetBrains Mono` — code labels, metrics

### Dark / Light Mode
Powered by `next-themes`. CSS custom properties swap on `.dark` class. Complete token set for both themes.

---

## 📱 Mobile
- Responsive at all breakpoints
- Three.js particle count reduced on mobile (1200 vs 2800)
- Cursor hidden on touch devices
- Typography scales with `clamp()`
- Mobile hamburger with animated drawer
