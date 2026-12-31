import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { photos } from "@/content/photos";
import { clinic, googleReviews } from "@/content/site";
import { ArchTeeth } from "./arch";
import { OpenStatus } from "./open-status";
import { Photo } from "./photo";

const i = (n: number) => ({ "--i": n }) as React.CSSProperties;
const lines = [["A Healthier"], ["Smile."], ["A More"], ["Confident You."]];

export function Hero() {
  return (
    <section data-scene className="night on-dark relative overflow-hidden">
      <div className="shell grid min-h-[100svh] items-end gap-x-10 gap-y-12 pt-28 lg:grid-cols-[1.12fr_1fr] lg:gap-x-16">
        <div className="self-center lg:pb-16 lg:pt-6">
          <h1 className="text-[clamp(2.9rem,min(6.7vw,12.2svh),6.9rem)] leading-[0.98]">
            {lines.map(([text], n) => (
              <span key={text} className="line-mask"><span className={`rise ${n > 1 ? "text-gold" : ""}`} style={i(n)}>{text}</span>{" "}</span>
            ))}
          </h1>
          <p className="appear mt-7 max-w-[30rem] text-lg text-ivory/85 lg:text-xl lg:leading-relaxed" style={i(5)}>
            Thoughtful dental care, advanced technology and a gentle approach to every smile.
          </p>
          <div className="appear mt-9 flex flex-wrap gap-3" style={i(6)}>
            <Link href="/#book" data-magnetic className="btn btn-gold">Book an Appointment <ArrowRight className="btn-arrow size-4" aria-hidden /></Link>
            <Link href="/#treatments" data-magnetic className="btn btn-line">Explore Our Treatments</Link>
          </div>
          <p className="appear mt-9 text-ivory/80" style={i(7)}><OpenStatus /></p>
        </div>

        {/* The photo sits inside a dental arch; the frame of teeth is drawn around it. */}
        <div className="relative mx-auto w-full max-w-[34rem] self-end lg:max-w-none">
          <div className="relative mx-auto aspect-[10/12] max-h-[82svh] w-[86%] lg:aspect-auto lg:h-[78svh] lg:min-h-[32rem]">
            <svg data-depth="-14" viewBox="0 0 100 58" className="absolute -left-[9%] -top-[8%] w-[118%] overflow-visible" aria-hidden>
              <ArchTeeth cx={50} cy={57} rx={48.5} ry={53} depth={3.4} fill={0.84} className="fill-gold/75" animated />
            </svg>
            <div className="absolute inset-0 overflow-hidden bg-navy" style={{ borderRadius: "50% 50% 0 0 / 40% 40% 0 0" }}>
              <Photo photo={photos.hero} sizes="(min-width: 64rem) 105vw, 170vw" parallax hero label />
              <div className="absolute inset-0 bg-linear-to-t from-midnight/45 to-transparent to-40%" />
            </div>
            <div data-depth="22" className="absolute -left-[7%] bottom-[16%] lg:-left-[18%]">
              <a
                href={googleReviews} target="_blank" rel="noopener noreferrer"
                className="glass drift block rounded-3xl !bg-midnight/55 px-6 py-5 shadow-card"
              >
                <span className="flex items-center gap-2 font-display text-4xl leading-none">
                  {clinic.rating.value}<span className="sr-only"> out of 5</span><Star className="size-6 fill-gold text-gold" aria-hidden />
                </span>
                <span className="mt-2 block font-medium">Google Rating</span>
                <span className="block text-ivory/80">{clinic.rating.count} Reviews</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
