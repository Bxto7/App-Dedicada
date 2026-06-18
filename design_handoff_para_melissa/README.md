# Handoff: "Para Melissa" — Web de aniversario (romántica, scroll narrativo)

## Overview
Single-page, scroll-driven romantic website built as a 2-month anniversary gift. One continuous vertical page, mobile-first, dreamy pastel aesthetic. Spanish copy. Recipient: **Melissa** (apodo "Gordi"). Author/signature: **Beto**. The page is a sequence of themed sections the user scrolls through: hero → live counter → reasons → redeemable coupons → travel "map" → music playlist → photo gallery → final letter.

## About the Design Files
The files in this bundle are **design references created in HTML** — a working prototype showing the intended look and behavior, **not production code to ship directly**. The task is to **recreate this design in the target codebase's environment** (React, Next, Vue, plain HTML/CSS/JS, etc.) using its established patterns. If there is no existing codebase, plain **HTML + CSS + a small amount of vanilla JS** is the most appropriate choice for this — it's a static personal site.

> Note: the prototype is authored as a "Design Component" (`.dc.html`) with a custom streaming runtime + a `<image-slot>` web component. **Ignore that runtime when reimplementing.** Treat the markup, inline styles, and the logic class as a spec. Re-express the logic class's `renderVals()` as plain component state / template data.

## Fidelity
**High-fidelity (hifi).** Final colors, typography, spacing, animations and copy are all here — recreate pixel-faithfully. Exact tokens are listed below.

## Design Tokens

### Colors
| Role | Hex |
|---|---|
| Page background (cream) | `#fff7f2` |
| Section pink | `#fbeaf0` |
| Section lavender | `#f1ebfb` |
| Card white | `#ffffff` |
| Primary text (deep mauve) | `#5b4350` |
| Body text muted | `#8c7480` / `#6b5260` |
| Soft muted | `#9a8294`, `#b09cb9`, `#c39db4` |
| Rose (primary accent) | `#d87a96` |
| Rose light (gradient top) | `#f49bb4` |
| Lavender accent | `#a785cf` |
| Gold accent | `#c79a5b` |
| Heart pinks | `#f3a6bd`, `#f7c8d4` |
| Card borders | `#f6d7e1`, `#f7dde6`, `#efe1f5`, `#ece0f6` |
| Coupon dashed border | `#eeb6c8` |

Hero background: `radial-gradient(120% 90% at 50% 0%, #ffe9f0 0%, #f3e6fb 42%, #fff7f2 100%)`.
Primary button gradient: `linear-gradient(120deg, #f49bb4, #d87a96)`.
Section backgrounds transition pink↔lavender via vertical `linear-gradient(180deg, …)` to blend between sections.

### Typography (Google Fonts)
- **Display / headings:** `'Cormorant Garamond', serif` — weights 400/500/600, used at clamp sizes (h1 `clamp(72px,16vw,180px)`, h2 `clamp(34px,6vw,56px)`).
- **Handwriting accents:** `'Caveat', cursive` — weights 500/600/700. Used for section eyebrows, captions, and the entire final letter body (~22–34px).
- **Body / UI:** `'Quicksand', sans-serif` — weights 400/500/600/700. Buttons are weight 700.
- Eyebrow labels: uppercase, `letter-spacing:2–5px`, 11–13px, weight 600–700.

### Spacing / Shape
- Section vertical padding: `96px 24px` (hero `min-height:100vh`; final section `96px 24px 120px`).
- Card radius: `20–26px`; coupon cards `24px` with `2px dashed` border; letter card `8px`; photo frames `6px`.
- Pills/buttons radius: `999px`.
- Content max-widths: hero text `440px`, counter `840px`, reasons `980px`, coupons `1040px`, map `820px`, playlist `680px`, letter `620px`.
- Card shadows: `0 10px 26px rgba(216,122,150,.10)` (rose) and `0 12px 30px rgba(167,133,207,.12)` (lavender); hero button `0 12px 26px rgba(216,122,150,.4)`.

## Screens / Views
Single page, eight stacked sections in this order:

### 1. Hero
- Full-viewport, centered. Radial pastel gradient background.
- Floating hearts (`♥`) and twinkles (`✦`) absolutely positioned, rising via `floatUp` keyframe (see Animations). ~7 hearts + 3 twinkles at varied left%, sizes 16–30px, staggered delays.
- Content: eyebrow "para mi Gordi" (Caveat, `#d87a96`, 30px) → uppercase "Feliz dos meses contigo" → **h1 "Melissa"** (huge Cormorant) → "mi persona favorita ♡" (Caveat gold, rotated -3deg) → paragraph → **primary button "Empieza aquí ♥"** (scrolls to counter) → bottom "scroll ↓" cue with `bob` animation.

### 2. Contador (live counter) — `id="contador"`
- Eyebrow + h2 "Tiempo a tu lado" + "Juntos desde el 18 de abril de 2026 ♡".
- Four stat cards (días / horas / minutos / segundos) in a wrapping flex row, `gap:18px`, each `flex:1 1 130px; max-width:170px`, alternating rose/lavender gradient fills. Numbers in Cormorant `clamp(40px,8vw,60px)`; labels uppercase.
- Closing line: "han pasado **{metDays} días** desde que te conocí en Cajamarca. Amor a primera vista. 💛".

### 3. Por qué te quiero
- Eyebrow + h2. Responsive grid `repeat(auto-fit, minmax(260px,1fr))`, `gap:20px`. 6 white cards, each an emoji icon + a reason line. Hover: `translateY(-6px)` + deeper shadow.

### 4. Cupones (redeemable coupons) — core interactive module
- Grid `repeat(auto-fit, minmax(260px,1fr))`, `gap:22px`. 5 coupon cards (dashed border, ticket look): circular emoji badge + "Cupón · Gordi" label + title + description + full-width **"Canjear ahora"** button.
- On claim: an overlay covers the card with a rotated "¡CANJEADO!" stamp (Cormorant, `#d87a96`, 3px border, `pulseHeart` animation) + "Avísame y lo cumplimos ♡". **Claim state persists in `localStorage` under key `melissa_coupons`** (object `{ [id]: true }`).

### 5. Nuestro mapa (travel timeline)
- Vertical dashed connector line (`repeating-linear-gradient`) with 5 stops. Each stop: circular emoji pin (absolute, overlapping the line) + a card (name in Cormorant + uppercase tag + description). Card hover: `translateX(6px)`.

### 6. Playlist
- Centered header. A rounded "player" container holds 6 song rows. Each row: square gradient thumb (left), title + artist, a `♥` (right). Clicking a row toggles it "playing": thumb shows 4 animated equalizer bars (`eq` keyframe), others show a ▶. Only one plays at a time (or none). Decorative only — **no real audio**.

### 7. Galería (photo gallery)
- Grid `repeat(auto-fit, minmax(200px,1fr))`, `gap:18px`. 4 polaroid-style frames (white padding, slight `rotate(-2deg…2deg)`, Caveat caption beneath). Each holds a **user-fillable image slot** the recipient/author drags photos into.
- In the prototype these are `<image-slot>` web components persisting to a sidecar. **In production, implement as `<input type="file">` + object-URL preview, or just `<img>` with provided sources.** Captions: "nosotros", "tu sonrisa", "una aventura", "Cajamarca".

### 8. Carta final (letter)
- Centered "paper" card (`8px` radius, soft shadow), 💌 badge pinned at top with `pulseHeart`. h2 "Para ti, Gordi" + 3 paragraphs of handwriting (Caveat ~24px) + signature "— Beto ♡" (Caveat 34px, right-aligned). Footer line below the card.

## Interactions & Behavior
- **Scroll-reveal:** every section below the hero starts at `opacity:0; transform:translateY(30px); transition:opacity .8s ease, transform .8s ease` and animates to visible when scrolled into view (IntersectionObserver, `threshold:0.08`, `rootMargin:'0px 0px -8% 0px'`). **Implement a failsafe** so content can never stay stuck hidden if JS/observer fails: also reveal on a scroll listener and force-reveal-all after a timeout. (This was a real bug in the prototype — don't leave reveal solely dependent on the observer firing.)
- **Hero button** smooth-scrolls to `#contador` (`window.scrollTo`, not `scrollIntoView`).
- **Counter** ticks every 1s.
- **Coupon claim** is one-way in the prototype (no un-claim) and persisted.
- **Button states:** primary buttons hover `translateY(-4px) scale(1.04)` + bigger shadow, active `scale(.97)`; easing `cubic-bezier(.34,1.56,.64,1)` (springy).
- **Responsive:** all grids use `auto-fit minmax`, headings use `clamp()` — collapses to single column on mobile with no extra work.

## State Management
- `now: number` — `Date.now()`, updated each second → drives counter.
- `claimed: { [couponId]: boolean }` — hydrated from `localStorage['melissa_coupons']`, written on each claim.
- `playing: number | null` — index of the currently "playing" song row.
- Reveal visibility is DOM/CSS state (no app state needed) but must have the failsafe above.

### Key dates (hardcoded)
- **Relationship start:** `2026-04-18` (basis for the counter).
- **Met:** `2026-02-14` in Cajamarca (basis for "{metDays} días").
- Footer date shown: "18 de junio de 2026".

## Content / Copy
All copy is in the HTML file and is final — reuse verbatim. Coupons: Desayuno (🥐), Almuerzo (🍝), Cena (🍷), Peluche (🧸), Libro (📖). Songs: Lover, Paper Rings (Taylor Swift); Me Rehúso, Swing (Danny Ocean); Off My Face, Ghost (Justin Bieber) — titles/artists only, **no lyrics**.

## Animations (CSS keyframes)
- `floatUp` — hearts rise from `translateY(20vh) scale(.6)` to `translateY(-110vh) scale(1.1) rotate(40deg)`, fading in/out (9–15s, staggered).
- `pulseHeart` — scale 1↔1.12 (stamps, 💌).
- `bob` — translateY 0↔-9px (scroll cue).
- `eq` — `scaleY(.35)↔1`, `transform-origin:bottom` (equalizer bars, staggered delays).
- `twinkle` — opacity/scale pulse (✦).
- Reveal transition: `opacity/transform .8s ease`.

## Assets
- **Fonts:** Cormorant Garamond, Caveat, Quicksand (Google Fonts).
- **Icons:** Unicode emoji only (🥐🍝🍷🧸📖 / 📍⛰️🌊🎡🏡 / 🌎😊☕💫💛 / ♥ ✦ 💌). No image/SVG icon assets — swap for the codebase's icon set if preferred, but emoji match the casual romantic tone.
- **Photos:** none included — user supplies 4 photos at runtime via the gallery slots.

## Files
- `Para Melissa.dc.html` — the full design (markup + inline styles + logic class). Primary reference.
- `image-slot.js` — the prototype's user-fillable image placeholder component (for reference only; replace with a native file input in production).
