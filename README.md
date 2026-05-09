# AGA BABA — Coffee Sanctuary Website

A premium Next.js 14 website for **AGA BABA** café in Casablanca, designed to attract more clients with a refined dark luxury aesthetic, cinematic scroll animations, 3D coffee scene, and parallax effects.

## ✨ Features

- **Dark luxury Moroccan aesthetic** — coffee-tone palette with gold accents
- **3D coffee cup scene** built with Three.js + React Three Fiber (interactive, with steam particles)
- **Smooth scrolling** powered by Lenis
- **Scroll-triggered animations** with Framer Motion
- **3D tilt menu cards** that respond to cursor position
- **Parallax photo gallery** with image translation on scroll
- **Marquee text strip** for visual rhythm
- **Stroke text effects**, grain texture overlay, and gold glow accents
- **Embedded Google Maps** with custom styling (grayscale + sepia)
- **Fully responsive** mobile-first design
- **SEO-optimized** with proper meta tags

## 🛠 Tech Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom theme)
- Framer Motion (animations + parallax)
- Lenis (smooth scroll)
- Three.js + React Three Fiber + Drei (3D)
- Lucide icons
- Playfair Display + Inter + JetBrains Mono fonts

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open http://localhost:3000
```

## 📁 Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with fonts
│   ├── page.tsx         # Page composition
│   └── globals.css      # Theme + utilities
└── components/
    ├── SmoothScroll.tsx # Lenis wrapper
    ├── Navbar.tsx       # Sticky scroll-aware nav
    ├── Hero.tsx         # Big type + 3D cup
    ├── CoffeeScene.tsx  # Three.js scene
    ├── Marquee.tsx      # Scrolling tagline
    ├── About.tsx        # Story section
    ├── Menu.tsx         # 3D tilt cards
    ├── Experience.tsx   # Feature grid + parallax words
    ├── Gallery.tsx      # Parallax photo grid
    ├── Testimonials.tsx # Reviews
    ├── Visit.tsx        # Map + contact
    └── Footer.tsx       # Massive brand mark
```

## 🎨 Customization Quick Wins

- **Real photos**: replace Unsplash URLs in `Menu.tsx` and `Gallery.tsx` with the café's actual photos in `/public`.
- **Phone & Instagram**: update placeholders in `Visit.tsx` and `Footer.tsx`.
- **Hours**: tweak in `Visit.tsx` and `Footer.tsx`.
- **Menu items + prices**: edit `menuItems` array in `Menu.tsx`.
- **Testimonials**: edit `reviews` array in `Testimonials.tsx`.
- **Colors**: tweak coffee/gold scales in `tailwind.config.js`.

## 📸 Recommendations Before Launch

1. **Real photography** — the biggest single conversion lift. Replace stock images with photos of the actual café, baristas, drinks, and pastries.
2. **Hook up a real reservation system** (Resy, Tock, or a simple WhatsApp link).
3. **Add Google Analytics + Meta Pixel** for tracking.
4. **Connect a domain** + deploy on Vercel (one click).
5. **Schema.org LocalBusiness markup** in `layout.tsx` for richer Google results.

## 📦 Deploy on Vercel

```bash
vercel --prod
```

Or push to GitHub and import on [vercel.com](https://vercel.com) — auto-deploys on every push.

---

Built with ✦ for AGA BABA, Casablanca.
