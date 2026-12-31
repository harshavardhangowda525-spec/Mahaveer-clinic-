import type { Metadata } from "next";
import { BookingSection } from "@/components/booking-section";
import { PageHero } from "@/components/page-hero";
import { TreatmentCards } from "@/components/treatment-cards";

export const metadata: Metadata = {
  title: "Dental Treatments in Rajajinagar, Bengaluru",
  description: "Root canal treatment, fillings, crowns, cleaning, implants, gum care, children's and cosmetic dentistry explained in plain words by Mahaveer Dental Clinic, Rajajinagar.",
};

export default function TreatmentsPage() {
  return (
    <>
      <PageHero title="Treatments, explained plainly" intro="What each treatment is for, how a visit usually goes and how to look after your teeth afterwards." />
      <section aria-label="All treatments" className="bg-ivory band"><div className="shell"><TreatmentCards /></div></section>
      <BookingSection />
    </>
  );
}
