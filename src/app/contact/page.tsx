import type { Metadata } from "next";
import { BookingSection } from "@/components/booking-section";
import { LocationSection } from "@/components/location-section";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Book an Appointment, Hours and Directions",
  description: "Book a dental appointment in Rajajinagar on WhatsApp or call +91 76765 07538. Open Monday to Saturday, 10 AM to 2 PM and 4 PM to 8 PM. 1043, Dr Rajkumar Road, Bengaluru 560010.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Book a visit" intro="Request a time on WhatsApp, call us, or find your way to the clinic." />
      <BookingSection />
      <LocationSection />
    </>
  );
}
