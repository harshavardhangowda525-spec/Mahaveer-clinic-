import { CalendarDays, Phone } from "lucide-react";
import Link from "next/link";
import { telHref, whatsappHref } from "@/content/site";
import { WhatsAppIcon } from "./whatsapp-icon";

/** Phone: a fixed bottom bar. Wider screens: one floating WhatsApp button. */
export function QuickContact() {
  const item = "flex min-h-15 flex-col items-center justify-center gap-1 text-[0.82rem] font-semibold";
  return (
    <>
      <nav aria-label="Quick contact" className="on-dark fixed inset-x-3 bottom-3 z-50 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/15 bg-midnight/95 pb-[env(safe-area-inset-bottom)] text-ivory shadow-card md:hidden">
        <a href={telHref} className={item}><Phone className="size-5 text-gold" aria-hidden /> Call</a>
        <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={`${item} border-x border-white/12`}><WhatsAppIcon className="size-5 text-[#6ed696]" /> WhatsApp</a>
        <Link href="/contact#book" className={item}><CalendarDays className="size-5 text-gold" aria-hidden /> Book</Link>
      </nav>
      <aside aria-label="WhatsApp"><a
        href={whatsappHref()} target="_blank" rel="noopener noreferrer" data-magnetic aria-label="Chat with the clinic on WhatsApp"
        className="fixed bottom-6 right-6 z-50 hidden size-15 place-items-center rounded-full bg-[#0f7a45] text-white shadow-card md:grid"
      >
        <WhatsAppIcon className="size-7" />
      </a></aside>
    </>
  );
}
