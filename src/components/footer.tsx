import Link from "next/link";
import { hasTemporaryPhotos } from "@/content/photos";
import { clinic, isLive, mapsDirections, navigation, telHref, whatsappHref } from "@/content/site";
import { treatments } from "@/content/treatments";
import { Mark } from "./arch";

export function Footer() {
  return (
    <footer className="night on-dark overflow-hidden pt-20">
      <div className="shell grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.3fr_0.8fr]">
        <div>
          <Mark className="h-12 w-auto text-gold" />
          <p className="mt-5 font-display text-2xl">{clinic.name}</p>
          <p lang="kn" className="mt-1 font-kannada text-lg text-ivory/80">{clinic.nameKannada}</p>
        </div>
        <address className="not-italic text-ivory/85">
          <p>{clinic.address.street}<br />{clinic.address.area}<br />{clinic.address.city} {clinic.address.pin}</p>
          <p className="mt-5 grid justify-items-start gap-2">
            <a className="link" href={telHref}>{clinic.phoneDisplay}</a>
            <a className="link" href={whatsappHref()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="link" href={mapsDirections} target="_blank" rel="noopener noreferrer">Directions</a>
          </p>
        </address>
        <nav aria-label="Treatments">
          <ul className="grid gap-2 text-ivory/85">
            {treatments.map((t) => <li key={t.slug}><Link className="hover:text-gold" href={`/treatments/${t.slug}`}>{t.name}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <ul className="grid gap-2 text-ivory/85">
            {navigation.map((n) => <li key={n.href}><Link className="hover:text-gold" href={n.href}>{n.label}</Link></li>)}
          </ul>
        </nav>
      </div>

      <p aria-hidden lang="kn" className="mt-14 select-none text-center font-kannada text-[21vw] leading-[1.15] text-white/[0.055]">{clinic.shortKannada}</p>

      <div className="shell flex flex-col gap-3 border-t border-white/12 pb-36 pt-6 text-sm text-ivory/70 md:flex-row md:justify-between md:pb-8 xl:pl-28">
        <p>© {new Date().getFullYear()} {clinic.name}. Website by Infinity Web and Apps.</p>
        <p className="md:max-w-xl md:pr-20 md:text-right">
          {hasTemporaryPhotos && "Photos marked “Illustrative” are stock images, not the clinic or its patients. "}
          {!isLive && "Preview version, awaiting clinic approval."}
        </p>
      </div>
    </footer>
  );
}
