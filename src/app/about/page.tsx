import type { Metadata } from "next";
import { BookingSection } from "@/components/booking-section";
import { Doctors } from "@/components/doctors";
import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { Principles } from "@/components/principles";
import { photos } from "@/content/photos";

export const metadata: Metadata = {
  title: "About the Clinic and Our Dentists",
  description: "Meet Dr. Binali Mehta and Dr. Bhavya at Mahaveer Dental Clinic, a patient-focused family dental practice in Rajajinagar, Bengaluru.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="Dentistry that starts with listening" intro="Mahaveer Dental Clinic is a patient-focused practice on Dr Rajkumar Road in Rajajinagar, looking after children, adults and older patients." />
      <section aria-labelledby="doctors" className="bg-ivory band">
        <div className="shell">
          <h2 id="doctors" data-split className="display-lg mb-12">The dentists you will meet</h2>
          <Doctors />
        </div>
      </section>
      <section aria-labelledby="care" className="bg-paper band">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-unveil className="relative aspect-[4/5] overflow-hidden rounded-card rounded-tl-[9rem] lg:rounded-tl-[16rem]"><Photo photo={photos.patientExperience} sizes="(min-width: 64rem) 90vw, 190vw" parallax label /></div>
          <div className="self-center">
            <h2 id="care" data-split className="display-lg mb-10">What you can expect here</h2>
            <Principles />
          </div>
        </div>
      </section>
      <BookingSection />
    </>
  );
}
