import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export default function NotFound() {
  return (
    <PageHero title="This page is missing" intro="The link may be old or mistyped. You can still see our treatments or book a visit.">
      <Link href="/" className="btn btn-gold">Go to the home page</Link>
      <Link href="/contact#book" className="btn btn-line">Book an appointment</Link>
    </PageHero>
  );
}
