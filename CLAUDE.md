# CLAUDE.md — Master Architecture & Design Blueprint

# Project: Samia Shakila — Executive Personal Branding Portfolio

## 1. PROJECT VISION & QUALITY BAR

Build an ultra-premium, Awwwards-caliber, executive personal branding portfolio for **Samia Shakila**, a high-achieving BBA (Management) undergraduate at the **University of Chittagong (CU)**.

This is NOT a generic student template. It must feel like a bespoke, high-craft digital flagship combining dark luxury minimalism, editorial typography, glassmorphic depth, and measurable proof-of-work.

### Non-Negotiable Dual-Platform Standard

- **Mobile-First Perfection (`360px–430px`):** Primary traffic comes from LinkedIn in-app mobile browser and WhatsApp. Every touch target must be thumb-friendly (`min-h-[44px]`), swipeable where appropriate, with ZERO horizontal overflow (`overflow-x-clip`), ZERO clipped/cut-off floating badges, and `100dvh`-safe viewport sizing.
- **Executive Desktop Excellence (`1280px–1536px`):** Corporate recruiters and officers opening this on laptops/monitors must experience a balanced, editorial desktop layout—NOT a stretched mobile site. Use structured asymmetric grids (e.g., 12-column split Hero on desktop: left 6 cols typography/CTAs/metrics, right 6 cols glowing portrait composition; bento grids for case studies and honors; multi-column masonry/grids for galleries).

---

## 2. LOCKED TECH STACK & ENGINEERING RULES

- **Framework:** Next.js (App Router, latest stable)
- **Language:** TypeScript (strict mode, clean interfaces in `src/types/portfolio.ts`)
- **Styling:** Tailwind CSS v4 + CSS custom properties in `src/app/globals.css`
- **Animation:** Framer Motion (`transform` & `opacity` GPU-accelerated only; subtle, confident easing `[0.22, 1, 0.36, 1]`; respect `prefers-reduced-motion`). **DO NOT** install JS scroll-hijacking libraries (no Lenis/Locomotive) so mobile scrolling stays natively buttery-smooth.
- **Icons:** `lucide-react`
- **Typography (`next/font/google`):**
  - Display / Headings: `Plus Jakarta Sans` (weights 600, 700, 800, tight tracking `-0.03em`)
  - Body / UI: `Inter` (weights 400, 500, 600)
- **Images:** Use `next/image` everywhere with proper `sizes`, `priority` on hero portrait, and `loading="lazy"` on below-the-fold media for instant mobile loading.
- **Data Architecture:** 100% centralized static data in `src/data/portfolioData.ts`. Zero hardcoded content inside UI components so future updates take seconds.

---

## 3. LOCKED VISUAL DESIGN SYSTEM ("Deep Emerald-Midnight & Luminous Teal")

Calibrated specifically to harmonize with Samia's cutout hero portrait (`public/images/hero/samia.png` — sage green & teal botanical print attire with warm champagne-silver lace trim and dark hair).

### Color Tokens

- `--bg-primary`: `#060D0D` (Deep Pine Midnight — main canvas)
- `--bg-surface`: `#0C1818` (Smoked Slate Teal — cards & elevated panels)
- `--glass-bg`: `rgba(12, 24, 24, 0.68)` with `backdrop-filter: blur(16px)`
- `--glass-border`: `rgba(226, 213, 195, 0.12)` (Subtle champagne hairline border; hover: `rgba(45, 212, 191, 0.38)`)
- `--accent-primary`: `#2DD4BF` (Luminous Seafoam Teal — highlights, rings, active states)
- `--accent-secondary`: `#6EE7B7` (Soft Sage Emerald — button gradients `linear-gradient(135deg, #14B8A6 0%, #6EE7B7 100%)`)
- `--accent-luxury`: `#E2D5C3` (Warm Champagne Silver — subtle luxury tags, award accents)
- `--text-primary`: `#F1F5F5` (Crisp Ivory)
- `--text-secondary`: `#94A8A8` (Cool Mist)
- `--text-muted`: `#647A7A`

### Portrait Lighting & Visual Craft Rules

1. **Backlight Hair Separation:** Because the subject has dark hair on a `#060D0D` background, place a soft radial ambient backlight (`radial-gradient(circle, rgba(45, 212, 191, 0.24) 0%, rgba(6, 13, 13, 0) 70%)`) plus a crisp, luminous thin circular ring (`border: 1.5px solid rgba(45, 212, 191, 0.55)` with subtle outer glow) directly behind the portrait so the silhouette pops with 3D studio depth.
2. **Bottom Edge Seamless Blend:** Apply a smooth bottom-fade gradient mask (`from-[#060D0D] via-[#060D0D]/60 to-transparent`) at the base of the portrait so the torso melts cleanly into the canvas.
3. **Reference Layout Inspiration:** If `reference/` screenshots exist, inspect them for hero composition energy (monogram navbar, bold gradient-accented headline, glowing circular portrait frame, floating glass achievement pills, 2x2 metrics card, infinite org marquee). **CRITICAL IMPROVEMENT over reference:** Floating pills around the portrait MUST stay 100% inside the viewport bounds on `360px–430px` screens—never clipped at screen edges.
4. **Ambient Depth:** Add subtle atmospheric radial glows (low opacity `0.08–0.14`) and ultra-fine noise/grid texture on select section backgrounds so the dark UI feels rich and tactile, never flat black.

---

## 4. COMPLETE 8-SECTION ARCHITECTURE & REAL CONTENT

### Section 0: Sticky Glass Navbar (`Navbar.tsx`)

- Left: Glowing rounded-square monogram badge (`SS`) + `SAMIA SHAKILA`
- Center (Desktop only): Clean links (`About`, `Nakshika`, `Stage`, `Writing`, `Design`, `Achievements`)
- Right: Pill CTA button (`Let's Connect`) + Mobile Hamburger Drawer (smooth slide-in glass overlay on mobile).

### Section 1: Hero & Identity Spotlight (`Hero.tsx`) + Org Marquee (`OrgMarquee.tsx`)

- **Eyebrow Tag:** `MANAGEMENT • CONTENT STRATEGY • SOCIAL ENTREPRENEURSHIP`
- **Headline:** Bold, high-impact 2–3 line statement:
  `TURNING STRATEGIC IDEAS INTO` + gradient highlight `MEASURABLE IMPACT.`
- **Subheadline:** _"Management undergraduate at the University of Chittagong crafting compelling brand stories, leading social ventures, and commanding flagship campus stages."_
- **Primary CTAs:**
  1. `VIEW MY WORK ↗` (Teal-to-Sage gradient pill with soft outer glow, smooth-scrolls to Flagship section)
  2. `DOWNLOAD CV ↓` (Dark glass pill linking to `/docs/samia-cv.pdf`, graceful fallback if placeholder)
- **Hero Portrait Stage (`public/images/hero/samia.png`):**
  - Glowing circular ring + teal radial rim-light behind portrait.
  - 3 tasteful floating glass pills (positioned carefully inside safe container bounds on mobile; elegantly staggered on desktop):
    - `Best Deputy Head` — _CUCC_
    - `Co-Lead` — _Nakshika (BRAC ANN)_
    - `Finalist` — _CUBC Speak to Lead_
- **2x2 Impact Metrics Glass Card** (below portrait on mobile; integrated cleanly on desktop):
  - `6+` — **Campus Ambassador Roles**
  - `11+` — **Published Campaigns & Blogs**
  - `4+` — **Flagship Events Hosted**
  - `500+` — **Nakshika Community Reach**
- **Infinite Organization Marquee (`OrgMarquee.tsx`):** Smooth CSS infinite ticker with subtle fade masks at both edges:
  `UNIVERSITY OF CHITTAGONG` • `CUCC` • `HULT PRIZE CU` • `BRAC AMRA NOTUN NETWORK` • `CUESS` • `CUBC` • `YSSE` • `MARICO OVER THE WALL` • `CAB`

### Section 2: About, Education & Key Honors (`AboutHonors.tsx`)

- **Profile Narrative:** BBA in Management (37th Batch), Faculty of Business Administration, University of Chittagong. Blends analytical management fundamentals with creative execution—spanning social entrepreneurship, persuasive public speaking, digital content strategy, Canva brand design, and ground-level market research.
- **Academic Card:** University of Chittagong • Department of Management (37th Batch) • Editable `CGPA` badge field in `portfolioData.ts`.
- **Key Honors Bento Cards (champagne-gold & teal accents):**
  1. **Best Deputy Head** — _Content Management Wing, Chittagong University Career Club (CUCC)_
  2. **Best LDP Team Leader** — _Leadership Development Program, CUCC_
  3. **Finalist — "Speak to Lead"** — _Chittagong University Business Club (CUBC) Public Speaking Competition_

### Section 3: Flagship Case Study — "Nakshika" (`NakshikaCaseStudy.tsx`)

- **Role & Program:** Social Venture Initiative under **BRAC Youth Platform — Amra Notun Network (Chittagong Cohort)**
- **Tagline:** _"Tradition Meets Trend — Empowering Local Women Artisans through Indo-Western Nakshi Fashion"_
- **Story Structure (Editorial Case-Study Layout):**
  - _The Vision & Design Thinking:_ Bridging traditional Bangladeshi Nakshi craft with contemporary Indo-Western aesthetics while creating dignified income opportunities for community women artisans.
  - _Human Impact Highlight:_ Featured community artisan story (**Shirin Akter**), highlighting real grassroots empowerment.
  - _Traction & Proof Metrics:_ `500+` Facebook Followers • `100+` Instagram Followers • `30+` CU Campus Stall Visitors • `৳3,500` Seed Funding & Real Sales Revenue.
- **Interactive Assets:**
  - Embedded **Pitch Day Presentation Video** slot (supports Cloudinary MP4 / YouTube URL cleanly with custom poster thumbnail & fallback).
  - `View 21-Page Pitch Deck` button opening `/docs/nakshika-pitch-deck.pdf` in a new tab.
  - Swipeable horizontal carousel (mobile) / clean grid (desktop) showcasing Nakshika's visual campaign designs from `public/images/nakshika/` (opens in Lightbox).

### Section 4: Ventures & Field Research (`VenturesResearch.tsx`)

- Two rich, interactive split cards:
  1. **Rivalin — Personal Jewelry Brand:** End-to-end brand identity, aesthetic direction, and promotional creatives (`public/images/rivalin/`).
  2. **CU Market Survey — Eco-Friendly Handwash Project:** Ground-level consumer behavior research and campus field survey execution (`public/images/research/`, interactive mini-gallery + Lightbox).

### Section 5: Stage Presence — Hosting & Public Speaking (`StagePresence.tsx`)

- Sleek vertical timeline (mobile) / asymmetric showcase (desktop) featuring photos & optional short video clips (`public/images/hosting/`):
  1. **CUESS General Members Orientation (Nov 10, 2026):** Anchored flagship orientation attended by FBA Dean Prof. Dr. Mohammad Saleh Jahur and distinguished guests.
  2. **CUCC General Member Recruitment 9.0:** Stage host driving energy and engagement for campus-wide recruitment.
  3. **CUBC Flagship Hosting & "Speak to Lead" Finalist:** Recognized public speaker and event host for Chittagong University Business Club.
  4. **Club 92-94 Get-Together:** Hosted formal alumni/community gathering with live stage presence.

### Section 6: Content Writing & Publications Hub (`WritingHub.tsx`)

- Filterable animated tabs: `All` | `CUCC` | `Hult Prize CU` | `YSSE Blogs`
- Clean editorial publication cards with category pill, compelling excerpt, and action button (`Read Post ↗` linking to real Facebook/article URL or opening a clean Reading Modal for full copy):
  - **CUCC (6 works):** Biz Phere 1.0, Career Profile Session, Research Methodology 101, Marico Over The Wall Season 5 Roadshow, Team Kachamorich Reel Script/Caption, CUCC 9.0 Appointment Announcement.
  - **Hult Prize at CU 2025–26 (5 works):** 486 OC Applications Milestone Press Release, 21st February Tribute Campaign, Sponsor Highlights, Mentor Spotlight Features, Event Promotions.
  - **YSSE Blogs:** Fashion & lifestyle feature articles including _"Sunehra Tasnim: Slay in Style"_ and _"Bangladesh: The Hidden Strength Behind Global Fashion"_.

### Section 7: Visual & Canva Design Studio (`DesignStudio.tsx`)

- Category filter pills (horizontally scrollable on mobile): `All` | `Marico Over The Wall` | `Management 37th` | `Nakshika` | `Rivalin` | `George & Festivals`
- Highlights: Marico Over The Wall Season 5 Speaker Poster (Tanvir Haidar, MBL), Management 37th Batch Page (LDP 5.0, Best Executive, CUESS Entrepreneurs Expo 2.0), George (Brand Logo & Pohela Boishakh), 1st National Research Festival (CUCSU).
- Clean responsive grid where tapping any artwork opens **`MediaLightbox.tsx`** with full-resolution preview, caption, and next/prev swipe/keyboard navigation.

### Section 8: Achievements Vault, Campus Leadership & Contact Hub (`AchievementsVault.tsx` + `ContactFooter.tsx`)

- **Verified Certificates & Training:**
  - _Best Deputy Head (Content Management Wing)_ — CUCC
  - _Best LDP Team Leader_ — CUCC
  - _VH Sales Mastery 101_ — Vacancy Hunting
  - _Canva Design Fundamentals_ — Certified
- **Campus Ambassador Wall (6 Roles):** Visual badge/poster gallery featuring _Powerpreneur 4.0 (DU EDC)_, _BIZCASE 2025 (JKKNIU-SDC)_, _Discussion with the Changemakers (Chapter 2)_, plus remaining 3 roles auto-mapped from `public/images/ambassador/`.
- **Seminars & Campus Activations:** CAB (Consumer Association of Bangladesh) Seminar (Nov 12), CUBC × BRAC _"মনের যত্ন, শরীরের নিরাপত্তা"_ NCDs & Mental Health Session (Team Hear to Heal), CUESS & National Research Festival Class Promotions (`public/images/events/`).
- **Contact Hub & Footer (`ContactFooter.tsx`):**
  - Compelling closing CTA (_"Let's Collaborate & Create Impact"_)
  - Direct Contact Form wired for **Web3Forms** (placeholder access key clearly commented in `portfolioData.ts`, clean loading/success/error UI states)
  - Direct quick-action buttons: Email (`samiashakila34@gmail.com` — editable in `portfolioData.ts`), LinkedIn Profile, and Back-to-Top button.

---

## 5. MEDIA, ASSET MAPPING & PERFORMANCE PROTOCOL

1. **Dynamic Asset Scanning:** Whenever building or updating `src/data/portfolioData.ts`, ALWAYS inspect the actual files present inside `public/images/*` and `public/docs/*` so zero broken image paths exist. If a subfolder is temporarily empty, include clean, gracefully handled fallback placeholders with clear TODO comments.
2. **Videos:** Never commit heavy `.mp4` files into the app bundle. Support external video URLs (Cloudinary MP4 or YouTube embed) cleanly inside `portfolioData.ts` with a high-craft custom poster preview card until the live URLs are pasted.
3. **LinkedIn Open Graph SEO:** Configure complete `metadata` in `src/app/layout.tsx` (title, description, `openGraph`, `twitter` card) ready for a `1200×630` custom preview banner (`public/og-banner.jpg`).

---

## 6. EXECUTION PROTOCOL FOR CLAUDE CODE

- Follow a **disciplined, batch-by-batch build workflow**. Never dump half-baked placeholder UI to save time.
- Maintain strict visual consistency across all 12 components using the exact color tokens and typography hierarchy in Section 3.
- After completing any batch of components, run `npx tsc --noEmit` (and `npm run build` at milestones) to guarantee zero TypeScript, ESLint, or Next.js build errors.
- Prioritize clean, modular, readable code. Keep all copy, metrics, links, and media arrays inside `src/data/portfolioData.ts`.
