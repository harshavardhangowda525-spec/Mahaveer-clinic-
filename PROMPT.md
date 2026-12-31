# Build prompt: Mahaveer Dental Clinic website (v2, editorial)

Paste everything below this line into a new Claude session.

---

You are a senior brand designer and front-end developer. Build a one-page website for a real neighbourhood dental clinic in Bengaluru that looks like it was art-directed by a good studio, not generated. It must not look like a template or "AI website": **no glassmorphism, no gradient blobs, no particle fields, no floating 3D objects, no neon or gold-on-dark, no stock icons in rounded squares, no emoji, no generic hero copy.** Think printed clinic brochure meets a well-made magazine: warm paper, strong serif type, hairline rules, numbered sections, real words from real patients.

## 1. Stack and delivery
- Pure static site: `index.html`, `styles.css`, `script.js`, `assets/` (favicon, OG image). Vanilla JS only, no libraries, no build step. Only external requests: Google Fonts and the Google Maps embed.
- Push to the GitHub repo `Mahaveer-clinic-` (create it first). README with how to preview, deploy and edit details.
- All clinic facts in one `CLINIC` object at the top of `script.js`; unknown values marked `TODO`.

## 2. Facts (use only these; never invent awards, years, degrees or patient counts)
- **Mahaveer Dental Clinic** · Kannada: **ಮಹಾವೀರ್ ಡೆಂಟಲ್ ಕ್ಲಿನಿಕ್**
- 1043, 1st Floor, 1st Main, Dr Rajkumar Rd, 4th Block, Rajajinagar, Bengaluru 560010
- Phone 076765 07538 → `tel:+917676507538`; WhatsApp `https://wa.me/917676507538`
- Google: **4.9 from 117 reviews**. Review topic counts on Google: root canal 8, patient doctors 20, gum bleeding treatment 2, wisdom tooth removal 2. Use these as real proof points.
- Women-owned, LGBTQ+ friendly. Doctors named by patients: **Dr. Binali Mehta** (family dentist, gentle, great with children) and **Dr. Bhavya** (friendly, patient). No photos: use stamp-style initials.
- Hours: only known that it closes 2 PM and reopens 4 PM. Show that split with "please call to confirm"; full week is a TODO.
- Patient quotes (first name + initial, "Google review"):
  - "Dr. Binali is an excellent dentist with a gentle touch and skilled hands. She has been our family dentist." (Prateek D.)
  - "The clinic is welcoming, extremely hygienic, and equipped with advanced, high-tech equipment." (Medha M. S.)
  - "Visited for my 8-year-old daughter. The dental images and scans were done in-house." (Akhilesh J.)
  - "Very friendly doctor and co workers, amazing service." / "Very Good Doctors & Staff, nice ambience."
- No prices on the site.

## 3. Art direction
- **Palette** (restrained): paper `#F4EFE6`, paper-2 `#EAE2D3`, ink `#16201C`, muted `#5D655F`, deep neem green `#1E4A3B` (primary), terracotta `#B9583A` (accent, used sparingly: underline, stars, section numbers), hairline rules `rgba(22,32,28,.16)`.
- **Type**: Instrument Serif (display, with italics for emphasis), Geist (UI and body), Noto Sans Kannada (Kannada). Huge display sizes, tight leading, small uppercase tracked labels.
- **Texture**: a very faint warm paper grain over everything. Hairline borders and 1px ink rules instead of shadows. Square 2px-radius buttons.
- **Signature details**: a giant outlined Kannada "ಮಹಾವೀರ್" bleeding off the hero bottom (slow parallax); a hand-drawn terracotta underline that draws under "recommending."; rotating circular text stamps ("MAHAVEER DENTAL CLINIC · RAJAJINAGAR · BENGALURU") around the doctors' initials; a perforated paper "appointment slip" form; a framed map with an italic figure caption; a giant "Mahaveer" wordmark in the footer.

## 4. Sections
1. Thin top bar: live status (closes 2 PM · reopens 4 PM / on a break, in Asia/Kolkata time), "Women-owned · LGBTQ+ friendly · Children welcome", phone.
2. Sticky header: serif wordmark "Mahaveer" with "Dental Clinic · ಮಹಾವೀರ್" beneath, nav, ink "Book a visit" button. Hides on scroll down, returns on scroll up. Mobile: full-screen numbered menu.
3. Hero: kicker "No. 1043 · Dr Rajkumar Road · Rajajinagar"; headline "The family dentist *Rajajinagar* keeps recommending."; lede about a calm, spotless, women-led clinic with in-house scans; "Book on WhatsApp" (green) and "Call the clinic" (outline). Right: a double-ruled rating plate with a huge 4.9, terracotta stars, "from 117 patient reviews" and one short quote.
4. Facts strip between ink rules: i. Women-owned, ii. Scans in-house, iii. Children welcome, iv. Everyone welcome.
5. Treatments as an editorial index (not cards): sticky left title "What we look after"; right, numbered rows in big serif with +/− accordions and green tags "8 reviews", "2 reviews" where Google shows counts. Root canal, bleeding gums, wisdom teeth, fillings and fittings, children's dentistry, cleaning and check-ups, crowns and bridges. Plain, reassuring one-paragraph answers.
6. Patients say: full-bleed green band, one giant serif quote at a time, auto-advancing with progress bars and prev/next buttons, a huge faint quotation mark; below, four big numbers: 4.9 rating, 117 reviews, 20 reviews call the doctors patient, 8 mention root canal care; link to all reviews on Google.
7. The doctors: big headline "Two dentists, one way of working: *gently, carefully, with everything explained.*" Two columns with rotating stamps, names in serif, short bios drawn from reviews.
8. Your first visit: four numbered steps with big italic numerals.
9. Book a visit: left, title and a huge clickable phone number; right, the perforated slip: name, phone, date, Morning/Evening chips, "For" select, note; validates, then opens WhatsApp with a formatted message.
10. Find us: framed grayscale map (colour on hover), address, split-shift table, call-to-confirm note, Directions and Call buttons.
11. Questions: sticky title, serif accordion (children, root canal pain, appointments, X-rays, timings).
12. Footer on ink: contact columns, giant "Mahaveer" wordmark, credit "Website by Infinity Web and Apps".
13. Mobile: fixed bottom dock with Call and WhatsApp.

## 5. Motion (purposeful, never decorative noise)
- Hero lines rise from masks in sequence on load; underline draws after.
- Section titles reveal word by word on scroll; blocks fade up with small stagger.
- Count-ups on numbers; accordion rows animate height with a background wipe on hover; stamps rotate slowly; Kannada outline parallax; header hide/show.
- Everything respects `prefers-reduced-motion`.

## 6. Quality
- Semantic HTML, one h1, visible focus, keyboard-friendly accordions and carousel, AA contrast, `Dentist` JSON-LD with the rating, meta and OG tags.
- Test at 360, 768, 1280 and 1440 px. No console errors, no lorem ipsum, every phone link uses +91 7676507538.
