import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BookingSection } from "@/components/booking-section";
import { Doctors } from "@/components/doctors";
import { GalleryGrid } from "@/components/gallery-grid";
import { Hero } from "@/components/hero";
import { LocationSection } from "@/components/location-section";
import { Photo } from "@/components/photo";
import { Principles } from "@/components/principles";
import { Testimonials } from "@/components/testimonials";
import { TreatmentCards } from "@/components/treatment-cards";
import { WhyChoose } from "@/components/why-choose";
import { photos } from "@/content/photos";

export default function Home() {
  return (
    <>
      <Hero />

      <section id="about" aria-labelledby="about-title" className="bg-ivory band">
        <div className="shell">
          <h2 id="about-title" data-split className="max-w-5xl text-[clamp(2rem,4.6vw,4.2rem)] leading-[1.12]">
            A patient-focused dental practice in Rajajinagar, where care starts with listening.
          </h2>
          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
            <div className="grid grid-cols-[1.5fr_1fr] items-end gap-4 lg:gap-6">
              <div data-unveil className="relative aspect-[4/5] overflow-hidden rounded-card rounded-tl-[9rem] lg:rounded-tl-[14rem]"><Photo photo={photos.consultation} sizes="(min-width: 64rem) 70vw, 130vw" parallax label /></div>
              <div data-unveil className="relative aspect-[3/4] overflow-hidden rounded-card"><Photo photo={photos.equipment} sizes="(min-width: 64rem) 45vw, 80vw" parallax /></div>
            </div>
            <div className="self-center">
              <Principles />
              <Link data-reveal href="/about" className="btn btn-line mt-9">About the clinic <ArrowRight className="btn-arrow size-4" aria-hidden /></Link>
            </div>
          </div>
          <div className="mt-16 lg:mt-24"><Doctors /></div>
        </div>
      </section>

      <section id="treatments" aria-labelledby="treatments-title" className="bg-paper band">
        <div className="shell">
          <div className="mb-12 grid items-end gap-6 lg:mb-16 lg:grid-cols-[1.4fr_1fr]">
            <h2 id="treatments-title" data-split className="display-xl">Care for every stage of your smile</h2>
            <p data-reveal className="max-w-md text-lg text-slate lg:justify-self-end">From a first check-up to replacing a missing tooth. Open a treatment to see what it involves.</p>
          </div>
          <TreatmentCards />
        </div>
      </section>

      <WhyChoose />
      <Testimonials />

      <section id="gallery" aria-labelledby="gallery-title" className="bg-ivory band">
        <div className="shell">
          <h2 id="gallery-title" data-split className="display-xl mb-12 lg:mb-16">Take a look around</h2>
          <GalleryGrid />
        </div>
      </section>

      <BookingSection />
      <LocationSection />
    </>
  );
}
