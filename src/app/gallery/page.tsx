import type { Metadata } from "next";
import { BookingSection } from "@/components/booking-section";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Clinic Gallery",
  description: "The reception, treatment room and equipment at Mahaveer Dental Clinic, Rajajinagar, Bengaluru.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Know the place before you arrive" intro="Reception, treatment room and equipment. Open any photo to see it full size." />
      <section aria-label="Photos" className="bg-ivory band"><div className="shell"><GalleryGrid /></div></section>
      <BookingSection />
    </>
  );
}
