# Mahaveer Dental Clinic website

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP and Lucide icons. Every page is static. There is no database: appointment requests go to the clinic through WhatsApp.

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes the production version in `out/`, and `npm run preview` serves it. `npm run lint` and `npm run typecheck` check the code.

## Deploy

The site is hosted on Cloudflare Workers as static files (`wrangler.jsonc`). Sign in once with `npx wrangler login`, then:

```bash
npm run deploy
```

Settings are read when the site is built, so set them before that command:

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The final address, for example `https://example.com`. Defaults to the workers.dev address in `src/content/site.ts`. |
| `NEXT_PUBLIC_SITE_LIVE` | Leave unset for previews. Set to `true` at launch. |

Until `NEXT_PUBLIC_SITE_LIVE` is `true`, the site is a preview. Search engines are told not to index it, and it shows every treatment and review for the clinic to check. The live site shows **only confirmed treatments and approved reviews**, and the build stops if no treatment is confirmed.

## Before launch, with the clinic

- [ ] Treatments: set `confirmed: true` on each one offered, in `src/content/treatments.ts`. Have a dentist read the text.
- [ ] Reviews: compare the wording with Google, get permission, then set `approved: true` in `src/content/people.ts`.
- [ ] Doctors: add photos and qualifications in `src/content/people.ts`.
- [ ] Photos: replace the stock images (below).
- [ ] Address, phone, WhatsApp, hours, Sunday closing, rating and review count: check `src/content/site.ts`.
- [ ] General claims in `src/components/principles.tsx` and `src/components/why-choose.tsx`: confirm each is true.

## Replace a photo

1. Overwrite the file in `src/images`, keeping its name.
2. In `src/content/photos.ts`, update its `alt` text and delete `temporary: true`. The "Illustrative photo" label then disappears.

All current photos are temporary stock images from Pexels. The number is the Pexels photo ID (`https://www.pexels.com/photo/<id>/`).

| File | ID | File | ID |
| --- | --- | --- | --- |
| hero | 4269693 | root-canal | 4269694 |
| clinic-interior | 6812510 | fillings | 5355829 |
| reception | 7108325 | crowns | 6502343 |
| equipment | 6812477 | cleaning | 6627536 |
| team | 4687360 | implants | 4687905 |
| treatment-room | 6812479 | gum-care | 3845728 |
| patient-experience | 3952125 | children | 8224633 |
| hygiene | 6812550 | cosmetic | 6627574 |
| consultation | 3845983 | scan | 6502022 |

## Where things are

- `src/content`: all text, facts, photos and treatments
- `src/components`: page sections
- `src/components/motion-root.tsx`: scroll and pointer motion, driven by `data-` attributes
- `src/lib/time.ts`: opening status and appointment times, in India time

The star rating is left out of the structured data on purpose, because Google does not allow a business to mark up ratings copied from another site. `PROMPT.md` describes the earlier version of this website.
