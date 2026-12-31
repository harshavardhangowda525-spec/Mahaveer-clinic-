import { clinic, googleReviews, siteUrl, whatsappHref } from "@/content/site";
import { treatments } from "@/content/treatments";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** aggregateRating is left out on purpose: Google does not allow a business to
 *  mark up ratings copied from another site, its own Google rating included. */
export const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalBusiness"],
  "@id": `${siteUrl}/#clinic`,
  name: clinic.name,
  alternateName: clinic.nameKannada,
  url: siteUrl,
  image: `${siteUrl}/opengraph-image.png`,
  telephone: clinic.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${clinic.address.street}, ${clinic.address.area}`,
    addressLocality: clinic.address.city,
    addressRegion: clinic.address.state,
    postalCode: clinic.address.pin,
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", ...clinic.geo },
  hasMap: googleReviews,
  areaServed: ["Rajajinagar", "Bengaluru"],
  openingHoursSpecification: [["10:00", "14:00"], ["16:00", "20:00"]].map(([opens, closes]) => ({
    "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes,
  })),
  availableService: treatments.map((t) => ({ "@type": "MedicalProcedure", name: t.name, url: `${siteUrl}/treatments/${t.slug}` })),
  potentialAction: { "@type": "ReserveAction", target: whatsappHref() },
};

export const breadcrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${siteUrl}${path}` })),
});

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
