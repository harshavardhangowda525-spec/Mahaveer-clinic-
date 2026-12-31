/** Every clinic fact lives here. Change it once and the whole site follows. */

/** Set NEXT_PUBLIC_SITE_LIVE=true at launch. Until then the site is a preview:
 *  search engines are told not to index it, and unconfirmed treatments and
 *  reviews are shown so the clinic can check them. See README. */
export const isLive = process.env.NEXT_PUBLIC_SITE_LIVE === "true";

/** Change this, or set NEXT_PUBLIC_SITE_URL, when the clinic has its own domain. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mahaveer-dental.infinitywebandapps.workers.dev"
).replace(/\/$/, "");

export const clinic = {
  name: "Mahaveer Dental Clinic",
  nameKannada: "ಮಹಾವೀರ್ ಡೆಂಟಲ್ ಕ್ಲಿನಿಕ್",
  shortKannada: "ಮಹಾವೀರ್",
  phoneDisplay: "+91 76765 07538",
  phoneE164: "+917676507538",
  whatsapp: "917676507538",
  address: {
    street: "1043, 1st Floor, 1st Main, Dr Rajkumar Road",
    area: "4th Block, Rajajinagar",
    city: "Bengaluru",
    state: "Karnataka",
    pin: "560010",
  },
  /** From the clinic's Google Maps listing. */
  geo: { latitude: 12.9844756, longitude: 77.5600898 },
  rating: { value: 4.9, count: 117 },
} as const;

export const fullAddress = `${clinic.address.street}, ${clinic.address.area}, ${clinic.address.city}, ${clinic.address.state} ${clinic.address.pin}`;

export const telHref = `tel:${clinic.phoneE164}`;
export const whatsappHref = (text = "Hello Mahaveer Dental Clinic, I would like to book an appointment.") =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;

const mapsQuery = encodeURIComponent(`${clinic.name}, ${fullAddress}`);
export const mapsEmbed = `https://www.google.com/maps?q=${mapsQuery}&z=16&output=embed`;
export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
/** The clinic's own Google listing, where all reviews are shown. */
export const googleReviews = "https://www.google.com/maps?cid=9148031635354401639";

/** Minutes from midnight, India time. Index 0 is Sunday. */
const weekday = [
  { open: 10 * 60, close: 14 * 60 },
  { open: 16 * 60, close: 20 * 60 },
];
export const hours = [[], weekday, weekday, weekday, weekday, weekday, weekday] as const;
export const SLOT_MINUTES = 30;

export const navigation = [
  { href: "/treatments", label: "Treatments" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
] as const;
