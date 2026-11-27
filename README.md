# ATELIER KŌHĪ — 2026 Award-Level Concept Cafe Website

> **Cinematic, editorial, tactile, never template-like.**  
> A complete, production-ready digital sanctuary blending Japanese kissaten soul with Scandinavian minimalism.

---

## ☕ Live Local Preview
The development server is running locally:
```bash
npm run dev
# Server accessible at http://localhost:5173/
```
To create an optimized production build:
```bash
npm run build
npm run preview
```

---

## 💎 Features & Interactive Systems

1. **Design System & Visual Language**
   - **Curated Palette**: Warm cream (`#f4ede1`), deep roast charcoal (`#24211d`), antique gold (`#b8934f`), and nocturnal obsidian (`#13110f`).
   - **Typography**: Fluid display serif *Fraunces* (Google Fonts) with `clamp()` scaling and *Inter* clean sans.
   - **Liquid Glass Kit**: Backdrop blur + saturation, specular edge highlights, SVG distortion lenses, and floating pills.
   - **Static Film Grain & Gradient Mesh**: Custom non-blocking SVG noise overlay (`.film-grain`) and a 3-blob ambient gradient mesh.
   - **Toggles**: Dark/Light mode switch and Pause-Motion toggle honoring `prefers-reduced-motion`.

2. **3D WebGL Layer (React Three Fiber / Three.js)**
   - **Procedural Ceramic Cup**: Generated with Three.js `LatheGeometry`, Torus handle, and clearcoat physical material.
   - **Instanced Coffee Particles**: 28 floating roasted coffee beans rendered in a single draw call.
   - **Exploded View Sequence**: Synchronized with GSAP ScrollTrigger on Home to deconstruct micro-foam, crema, 9-bar espresso core, and stoneware with 3D spatial labels.
   - **Performance Guard**: Capped DPR at 1.5, tab-visibility pause, and an SVG procedural cup fallback.

3. **Complete Page Architecture**
   - **Home**: 3D Hero camera dive, interactive "Now Pouring" tasting modal, pinned exploded cup, velocity marquee, split-screen menu preview, ambience teaser strip, Critical Acclaim reviews, Gift Sanctuary Pass teaser with modal inquiry, and scaling typography climax.
   - **Menu**: Sticky liquid glass category navigation, real-time search input (by item, origin, or flavor notes), dietary filter chips (Single Origin, Washed, Vegan, Gluten-Friendly, Direct Trade), item detail popover modal, and bestseller badges.
   - **Ambience**: Pinned 4-phase Day-to-Night sequence (*Dawn 07:00*, *Midday 12:30*, *Golden Hour 17:15*, *Candlelight 20:00*) with an interactive glass time scrubber, horizontal interior scroll band, "Sound, Scent, Light" sensory breakdown, Web Audio ambient tone generator, and an architectural seating guide.
   - **Our Story**: Pinned 4-beat scroll sequence (*Origin*, *Craft*, *People*, *Sanctuary*), founder pull-quote, and craft Shigaraki ceramics showcase.
   - **Gallery**: Staggered masonry grid with filter tabs (*All*, *Coffee*, *Space*, *Bakes*, *Moments*) and a fullscreen liquid glass lightbox with keyboard arrow navigation and swipe support.
   - **Journal & Events**: Harvest essay archive with interactive **Essay Reader modal** for full-text articles, upcoming masterclasses with RSVP modal, and newsletter celebration feedback.
   - **Visit & Reserve**: Live open/closed status badge based on operational hours, table reservation form with phone number, past date prevention (`min={today}`), unique booking reference code generation (e.g. `KOHI-8429`) with one-click copy feedback, stylized vector map with glowing beacon pin, and an interactive FAQ accordion.
   - **404**: Poetic *"This cup is empty"* page with steaming SVG art and a return link.

4. **Audio & Micro-Interactions**
   - **Native Ambient Synthesizer**: Live Web Audio API kissaten room tone (analog pink noise tape warmth + 55Hz sub drone). Never autoplays; starts exclusively on user click.
   - **Liquid Scroll Cue**: Glass capsule holding a gold droplet that drips in a loop and morphs into a circular percentage gauge as you scroll.
   - **Desktop Custom Cursor & Mobile Bottom Bar**: Smooth trailing ring lens on desktop, and a mobile bottom quick bar for Menu, Reserve, Maps, and Tap-to-Call (`tel:`).

---

## 📋 Client Personalization Checklist (`TODO` Items to Replace)

All cafe details and copy are organized in [`src/data/cafeData.js`](file:///c:/Users/Hp/OneDrive/Desktop/cafe2.0/src/data/cafeData.js). To customize the website for your specific cafe, update the fields in this file:

| Setting | Location in `src/data/cafeData.js` | Current Placeholder Value |
| :--- | :--- | :--- |
| **Cafe Name** | `CAFE_CONFIG.name` | `ATELIER KŌHĪ` |
| **City & Address** | `CAFE_CONFIG.address` | `74 Rue de la Verrerie / 42 Toranomon Lane` |
| **Neighborhood** | `CAFE_CONFIG.neighborhood` | `Design District, Metropolis` |
| **Hours** | `CAFE_CONFIG.hours` | Weekdays: `07:00 — 19:00`, Weekends: `08:00 — 20:00` |
| **Phone** | `CAFE_CONFIG.phone` | `+1 (555) 839-2041` |
| **Email** | `CAFE_CONFIG.email` | `atelier@kohi-sanctuary.com` |
| **Instagram** | `CAFE_CONFIG.instagram` | `@atelier.kohi` |
| **Brand Vibe** | `CAFE_CONFIG.tagline` | `Slow mornings, poured with intent.` |
| **Story** | `CAFE_CONFIG.story` | Japanese kissaten + Scandinavian craft narrative |
| **Interior Materials** | `CAFE_CONFIG.interior` | Honed Greek travertine, charred cedar, fluted glass |

---

## 📷 Photographic Asset Manifest & Replacement Instructions

All visual assets are cataloged in [`src/data/images.js`](file:///c:/Users/Hp/OneDrive/Desktop/cafe2.0/src/data/images.js).

### Real Photos Replacement (`/public/images/real/`)
If you have real photography of your cafe:
1. Place your images into [`/public/images/real/`](file:///c:/Users/Hp/OneDrive/Desktop/cafe2.0/public/images/real/).
2. In `src/data/images.js`, update the `src` path for any image to point to `/images/real/your-image.jpg`.

---

## ⚡ Performance & Accessibility Audit

- **Scroll Performance**: Animations use exclusively `transform` and `opacity` properties via GSAP ScrollTrigger to ensure continuous 60fps rendering.
- **DPR Capping**: Capped at `1.5` on retina screens to prevent GPU bottlenecking on mobile devices.
- **Web Audio**: Native synthetic ambient generator starts strictly upon user interaction, avoiding autoplay restrictions and bandwidth overhead.
- **Accessibility**: Includes semantic headings (`<h1>` through `<h3>`), screen-reader friendly JSON-LD schema (`CafeOrCoffeeShop`), visible focus rings, dynamic document titles on route transitions, and full keyboard-navigable lightboxes and dialogs.
- **Reduced Motion**: Full support for `prefers-reduced-motion` plus a dedicated toggle in the navbar to pause animations.
