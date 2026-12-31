# Build prompt: Mahaveer Dental Clinic premium website

Paste everything below this line into a new Claude session.

---

You are a senior creative front-end developer and brand designer. Build a premium, award-quality, one-page marketing website for a real dental clinic in Bengaluru. It must feel like a ₹50,000+ agency build: calm, luxurious, clinical-clean, with advanced but tasteful motion and modern premium textures. It must load fast on a mid-range Android phone on 4G and be fully mobile-first.

## 1. Deliverable and stack

- Pure static site, no build step, no framework, no backend: `index.html`, `styles.css`, `script.js`, plus `assets/` (SVG favicon, OG image as SVG or PNG).
- Vanilla JavaScript only (ES2020). No jQuery, no GSAP, no external JS libraries. Only external request allowed: Google Fonts and the Google Maps embed iframe.
- Deployable as-is to Vercel, Netlify, Cloudflare Pages or GitHub Pages.
- Commit to the GitHub repo `mahaveer-dental-clinic` (create it first, private) with a short README that says how to preview locally (`npx serve .` or open `index.html`) and how to deploy.
- Every clinic fact lives in one `CLINIC` config object at the top of `script.js` (name, phone, WhatsApp number, address, hours, map query, doctors, rating), so the clinic can change details without touching markup. Mark unknown values with `TODO:` comments.

## 2. Clinic facts (use only these; anything else is a clearly marked placeholder)

- Name: **Mahaveer Dental Clinic**; Kannada: **ಮಹಾವೀರ್ ಡೆಂಟಲ್ ಕ್ಲಿನಿಕ್** (show the Kannada name as a subtle secondary line in the hero and footer).
- Google rating: **4.9 ★ from 117 reviews**.
- Address: 1043, 1st Floor, 1st Main, Dr Rajkumar Rd, 4th Block, Rajajinagar, Bengaluru, Karnataka 560010. Plus code XHM6+Q2.
- Phone: 076765 07538 → `tel:+917676507538`; WhatsApp: `https://wa.me/917676507538`.
- Hours: split shift, closes 2 PM and reopens 4 PM (seen on a Thursday). Full weekly hours unknown → show the split shift with a "Please call to confirm timings" note and a `TODO` in config. Add a live "Open now / Closed now / Reopens at 4 PM" badge computed in Asia/Kolkata time from the config.
- Identity: women-owned, LGBTQ+ friendly. Show both as small, dignified badges in the "Why us" section (not loud rainbow graphics).
- Doctors named by patients: **Dr. Binali Mehta** (lead dentist, family dentist, gentle touch, great with children) and **Dr. Bhavya**. No photos available: use elegant monogram avatars (initials on a soft gradient disc with a fine ring) and a `TODO: replace with real photo` note. Do not invent degrees or years of experience; write "Qualifications: to be added" in config only, not visibly.
- What patients praise (use these as the content spine): very hygienic clinic, latest equipment, in-house dental images and scans, friendly and patient doctors and staff, nice ambience, gentle care that makes visits comfortable, family and kids dentistry.
- Treatments mentioned in reviews: root canal, gum bleeding treatment, wisdom tooth removal, fillings and fittings. Add standard general-dentistry services as well: cleaning and scaling, kids dentistry, crowns and bridges, smile care/whitening, dental check-ups and X-ray/scans.
- Review quotes you may use (short, first names or "Google reviewer"):
  - "Very friendly doctor and co workers, amazing service" (Google reviewer)
  - "Very Good Doctors & Staff, nice ambience." (Google reviewer)
  - "I got my filling and fittings done, good work and very happy with after treatment" (Google reviewer)
  - Paraphrased highlights (label as paraphrased, never as direct quotes): a family who calls Dr. Binali their family dentist; a parent whose 8-year-old daughter had a great experience with in-house scans; a patient praising the hygiene and high-tech equipment.
- Never show prices on the site. Never invent awards, years, patient counts or certifications.

## 3. Brand and visual direction

- Mood: "quiet luxury clinic". Think high-end Scandinavian dental studio meets Indian warmth.
- Palette (CSS custom properties):
  - `--ink: #0B1F2A` (deep teal-navy text)
  - `--teal: #0E7C7B` (primary)
  - `--mint: #7FD6C2` (accent glow)
  - `--pearl: #F6F4EF` (warm off-white background)
  - `--sand: #E9E2D6` (secondary surface)
  - `--gold: #C9A46A` (fine premium accent: rating stars, thin rules, small labels)
- Typography (Google Fonts, `display=swap`, preconnect): headings in **Fraunces** (optical, soft serif, 500–600), body in **Inter** (400/500). Kannada line in **Noto Sans Kannada**. Fluid type with `clamp()`.
- Premium textures:
  - Global fine film-grain overlay (inline SVG `feTurbulence` noise as a fixed, pointer-events-none layer at ~5% opacity, `mix-blend-mode: multiply`).
  - Soft animated gradient-mesh "aurora" blobs behind the hero (blurred radial gradients in mint/teal/sand drifting slowly).
  - Frosted-glass cards (`backdrop-filter: blur()` with a 1px inner highlight border and subtle inner shadow), with a graceful fallback where unsupported.
  - Hairline gold dividers and a faint dotted grid pattern on alternate sections.
  - A large, softly lit 3D-feeling tooth emblem built in SVG with gradients and a specular highlight (no stock photos).
- Generous whitespace, 12-column feel, max width ~1200px, rounded 24px cards, consistent 8px spacing scale.

## 4. Motion system (advanced but tasteful)

All motion must respect `prefers-reduced-motion: reduce` (disable non-essential animation, keep content visible). Use `transform` and `opacity` only, `requestAnimationFrame` for loops, and `IntersectionObserver` for scroll reveals.

1. **Intro loader**: 1.2 s max. Tooth emblem draws its outline (SVG stroke-dashoffset), clinic name fades up, then a curtain wipe reveals the page. Skip entirely on repeat visits (sessionStorage) and on reduced motion.
2. **Hero**: headline words rise in with staggered masked reveals; the aurora blobs drift; the tooth emblem floats and tilts toward the pointer (3D `perspective` tilt, damped with lerp); the rating badge counts up 0 → 4.9 and 0 → 117.
3. **Interactive canvas**: a lightweight particle field (≤ 60 particles on mobile, ≤ 120 on desktop) of soft mint dots gently connected by faint lines near the pointer, paused when the hero is off-screen or the tab is hidden.
4. **Custom cursor** on fine-pointer devices only: a small dot plus a lagging ring that grows over links and buttons.
5. **Magnetic buttons**: primary CTAs pull slightly toward the cursor.
6. **Scroll reveals**: sections fade/slide up with stagger; service cards have a spotlight hover (radial gradient following the pointer) and a 3D lift.
7. **Scroll progress bar** in gold at the very top; sticky header that shrinks and gains a glass background after scrolling.
8. **Reviews marquee**: two rows of review cards scrolling in opposite directions, pausing on hover/focus.
9. **Parallax**: subtle depth on decorative layers only.
10. **Smooth anchor scrolling** with header offset.

## 5. Page structure

1. **Header**: logo (SVG tooth mark + wordmark), nav (Services, Doctors, Why us, Reviews, Visit), "Book appointment" button. Mobile: animated hamburger → full-screen glass menu.
2. **Hero**: eyebrow "Rajajinagar, Bengaluru"; headline like "Gentle, modern dentistry for your whole family."; subline about hygiene, latest technology and in-house scans; Kannada name; two CTAs: "Book on WhatsApp" (primary) and "Call 076765 07538"; floating glass badge "4.9 ★ · 117 Google reviews"; live open/closed badge.
3. **Trust strip**: Hygiene first · In-house X-rays & scans · Kids & family care · Women-owned · LGBTQ+ friendly.
4. **Services**: 8 cards with custom inline SVG line icons: Root canal treatment, Gum care & bleeding gums, Wisdom tooth removal, Fillings & fittings, Kids dentistry, Cleaning & scaling, Crowns & bridges, Smile care. Each with a one-line, patient-friendly benefit (no medical claims, no prices).
5. **Doctors**: two glass profile cards for Dr. Binali Mehta and Dr. Bhavya with monograms, short warm bios based only on what patients say.
6. **Why us**: 4 feature blocks (Spotless hygiene, Latest equipment, Scans done in-house, Calm and caring team) + the two identity badges + an animated stat row (4.9 rating, 117 reviews, "Family dentist" style label instead of invented numbers).
7. **Patient experience timeline**: "Book → Consult & scan → Clear plan → Comfortable treatment → Aftercare", animated line that draws as you scroll.
8. **Reviews**: big 4.9 score with gold stars, the marquee, and a "Read all reviews on Google" link to a Google Maps search URL for the clinic.
9. **Book an appointment**: elegant form (name, phone, preferred date, preferred time slot: Morning / Evening, treatment dropdown, message). No backend: on submit, validate, then open WhatsApp with a neatly formatted pre-filled message to the clinic number. Also show "Prefer to call?" with the tel link.
10. **Visit us**: Google Maps embed (`https://www.google.com/maps?q=<encoded address>&output=embed`, lazy-loaded, grayscale-tinted until hover), address, hours table with today highlighted, "Get directions" button.
11. **FAQ**: 5 accordion items (Do you treat children? Is root canal painful? Do I need an appointment? Do you take X-rays at the clinic? What are your timings?). Answers careful and non-committal where facts are unknown ("Please call the clinic to confirm").
12. **Footer**: logo, Kannada name, address, phone, quick links, "© 2027 Mahaveer Dental Clinic", small "Website by Infinity Web and Apps" credit.
13. **Floating WhatsApp button** (bottom-right, with a gentle pulse) and, on mobile, a sticky bottom bar with "Call" and "WhatsApp".

## 6. SEO, accessibility, performance

- Semantic HTML5 landmarks, one `h1`, logical heading order, alt text / `aria-hidden` on decorative SVG, visible focus styles, colour contrast AA, keyboard-operable menu, accordion and marquee pause.
- `<title>`: "Mahaveer Dental Clinic | Dentist in Rajajinagar, Bengaluru"; meta description; canonical placeholder; Open Graph and Twitter tags; theme-color.
- JSON-LD `Dentist` schema: name, alternateName (Kannada), address (PostalAddress), telephone, geo placeholder, aggregateRating (4.9, 117), openingHoursSpecification marked TODO, priceRange omitted.
- Performance: Lighthouse mobile ≥ 90 on all four metrics; no layout shift; fonts preconnected; map iframe `loading="lazy"`; JS `defer`; animations paused off-screen; total page weight under 300 KB excluding fonts and map.
- Works with JS disabled (content visible, form falls back to a call link).

## 7. Quality bar and checks before you finish

- Test at 360px, 768px, 1280px and 1440px widths.
- No console errors. No placeholder lorem ipsum anywhere.
- Every phone and WhatsApp link uses +91 7676507538.
- No prices, no invented credentials, no fake statistics.
- Write a README with: what's included, how to edit `CLINIC` config, how to deploy, and a list of TODOs for the clinic (real photos, full weekly timings, doctor qualifications, domain).
