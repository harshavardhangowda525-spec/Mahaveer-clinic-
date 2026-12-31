import { MapPin, Navigation, Phone } from "lucide-react";
import { clinic, mapsDirections, mapsEmbed, telHref } from "@/content/site";

const rows = [
  ["Monday to Saturday", "10 AM to 2 PM", "4 PM to 8 PM"],
  ["Sunday", "Closed", "Please call to confirm"],
];

export function LocationSection() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="bg-ivory band">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div>
          <h2 id="visit-title" data-split className="display-xl">On Dr Rajkumar Road, Rajajinagar</h2>
          <address data-reveal className="mt-8 flex gap-4 text-lg not-italic">
            <MapPin className="mt-1.5 size-5 shrink-0 text-bronze" aria-hidden />
            <span>{clinic.address.street}<br />{clinic.address.area}<br />{clinic.address.city}, {clinic.address.state} {clinic.address.pin}</span>
          </address>
          <table data-reveal className="mt-8 w-full max-w-md text-left">
            <caption className="sr-only">Opening hours</caption>
            <tbody>
              {rows.map(([day, a, b]) => (
                <tr key={day} className="border-t border-ink/15 align-top last:border-b">
                  <th scope="row" className="py-4 pr-4 font-semibold">{day}</th>
                  <td className="py-4">{a}<br />{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <a href={mapsDirections} target="_blank" rel="noopener noreferrer" className="btn btn-navy"><Navigation className="size-4" aria-hidden /> Get directions</a>
            <a href={telHref} className="btn btn-line"><Phone className="size-4" aria-hidden /> Call the clinic</a>
          </div>
        </div>
        <div data-unveil className="relative min-h-[26rem] overflow-hidden rounded-card bg-mist shadow-card lg:min-h-[36rem]">
          <p className="absolute inset-0 grid place-content-center p-8 text-center text-slate">
            Map loading. If it does not appear, use Get directions.
          </p>
          <iframe
            title={`Map showing ${clinic.name} in Rajajinagar, Bengaluru`} src={mapsEmbed} loading="lazy"
            referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="absolute inset-0 size-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
