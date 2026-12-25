# Project memory

## Product intent & audience

- Single-page premium website demo for **Mehul Enterprises**, a building-materials store in Solan, Himachal Pradesh (established 1994).
- Products: timber, plywood, laminates, doors, wooden flooring, hardware & fittings; also a secondary tiles & sanitary showroom.
- Audience: local homeowners, builders, and contractors in Solan; goal is to impress the business owner as a professional demo.
- Full 13-section spec (hero → products → why-us → applications → showroom → feedback → map → hours → CTA → footer) — complete build, not a teaser landing page.
- Deployment target: Vercel; must pass `npm install`, `npm run dev`, `npm run build`.

## Brand personality & voice

- Established, trustworthy, premium-yet-honest local tradesman tone.
- Honesty is a hard rule: no fabricated reviews, names, quotes, or business details. Real ratings shown as-is (Google 2.6/5, 19 reviews; Justdial 2.8/5) with an invitation to leave feedback instead of invented testimonials.
- Copy is warm and service-oriented ("explore available options", "material guidance"), not pushy sales language.

## Visual design & UX direction

- Palette: deep forest green + cream + natural wood tones; premium dark-green CTA sections.
- Typography: Cormorant Garamond (serif headings) + Jost (sans body), loaded via Google Fonts.
- Layout variety mandated: full-width image sections, split image/text, editorial grids, asymmetric collages, alternating dark/light backgrounds, large typography — sections must not look identical.
- 9 user-provided photos used via direct imports from `/src/assets/` (hero, product cards, showroom gallery, application collage, CTA imagery).
- Modern line icons; numbered feature cards (01–06 style); hover zooms on images; scroll-reveal animations kept lightweight.
- Favicon: green "M" brand mark.
- Responsive throughout: mobile menu, floating Call/WhatsApp buttons on mobile, responsive product grids and image behavior.

## Decisions, constraints & rationale

- **No JSON image files, no external/stock image URLs (Unsplash/Pexels/random)** — all images imported directly as PNG/JPG from `/src/assets/`, originals kept.
- Functional requirements: sticky navbar (solid on scroll), smooth scrolling, `tel:+919816077794` links, WhatsApp via `https://wa.me/919816077794` with **product-specific pre-filled enquiry messages per category** (e.g., plywood example given in spec).
- Google Maps iframe embedded for main showroom; Get Directions / Call Store / WhatsApp buttons in the location section.
- SEO: exact page title and meta description per spec; semantic HTML (H1/H2/H3), image alts, Open Graph, favicon, LocalBusiness schema using only verified info.
- React components for maintainability; Vite-React framework.
- Contact facts (verified): main store The Mall (near Sainik Rest House / DC Office), Solan 173212; secondary branch near PNB Bank, Bypass Chowk (NH-5/Kathed); phone +91 98160 77794; hours Mon–Sat 9 AM–8 PM, Sun 9 AM–2 PM.
- Package install quirk: `npm install` failed on peer-dep resolution; `bun install` and `npm install --legacy-peer-deps` were used successfully.

## Open questions & assumptions

- Visual result not yet confirmed by the user — awaits owner preview feedback on layouts, colors, and wording.
- Copyright year 2026 and "Website Demo Design" label are per spec; may need updating before a real production launch.
- Exact wording of product-specific WhatsApp messages for categories other than plywood is assumed reasonable (spec only gave one example).