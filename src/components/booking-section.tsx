import { clinic, telHref, whatsappHref } from "@/content/site";
import { treatments } from "@/content/treatments";
import { BookingForm } from "./booking-form";
import { OpenStatus } from "./open-status";
import { WhatsAppIcon } from "./whatsapp-icon";

export function BookingSection() {
  return (
    <section id="book" aria-labelledby="book-title" className="relative overflow-clip bg-sand band">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="book-title" data-split className="display-xl">Choose a time that suits you</h2>
          <p className="mt-6 max-w-md text-lg text-slate">
            Send a request on WhatsApp and the clinic will reply to confirm. If you are in pain, calling is faster.
          </p>
          <a href={telHref} className="link mt-8 inline-block font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">{clinic.phoneDisplay}</a>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn btn-line"><WhatsAppIcon /> Message on WhatsApp</a>
            <OpenStatus className="text-slate" />
          </div>
        </div>
        <div data-reveal><BookingForm treatments={treatments.map(({ slug, name }) => ({ slug, name }))} /></div>
      </div>
    </section>
  );
}
