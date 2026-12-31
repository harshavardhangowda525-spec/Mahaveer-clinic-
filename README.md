# Mahaveer Dental Clinic — website

Premium one-page demo website for **Mahaveer Dental Clinic**, Rajajinagar, Bengaluru (ಮಹಾವೀರ್ ಡೆಂಟಲ್ ಕ್ಲಿನಿಕ್). Built by Infinity Web and Apps.

## What's inside
- `index.html`, `styles.css`, `script.js`, `assets/`: pure static site, no build step, no backend, no JS libraries.
- Motion: intro loader with tooth draw-on, masked headline reveal, 3D tooth orb that tilts with the pointer, interactive particle field, aurora gradient blobs, custom cursor, magnetic buttons, spotlight service cards, scroll reveals, count-ups, scroll progress bar, timeline line that draws on scroll, two-way review marquee. All motion respects "reduce motion".
- Textures: film grain, frosted glass, dotted grid, gold hairlines.
- Booking form that opens WhatsApp with a filled-in request; floating WhatsApp button; mobile Call/WhatsApp bar.
- SEO: meta + Open Graph tags, `Dentist` JSON-LD schema with the 4.9 / 117 rating.
- `PROMPT.md`: the full build prompt used for this site.

## Preview locally
Open `index.html` in a browser, or run `npx serve .` and visit the URL it prints.

## Deploy
Import the repo in Vercel (framework: "Other", no build command, output directory `.`), or Netlify / Cloudflare Pages with the same settings.

## Edit clinic details
All facts live in the `CLINIC` object at the top of `script.js` (phone, WhatsApp, address, map, hours).

## TODO for the clinic
- Full weekly timings (only the 2 PM to 4 PM break is known): fill `CLINIC.hours`.
- Real photos of the doctors, clinic and equipment (currently monogram avatars).
- Doctors' qualifications.
- Domain name, then update the canonical URL in `index.html`.
