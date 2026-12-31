import type { StaticImageData } from "next/image";
import { isLive } from "./site";

/** Add `photo` and `credentials` only once the clinic has supplied them. */
export const doctors: {
  name: string;
  initials: string;
  role: string;
  about: string;
  credentials?: string;
  photo?: StaticImageData;
}[] = [
  {
    name: "Dr. Binali Mehta",
    initials: "BM",
    role: "Dentist",
    about: "Sees patients at the clinic in Rajajinagar, from first check-ups through treatment to follow-up visits.",
  },
  {
    name: "Dr. Bhavya",
    initials: "B",
    role: "Dentist",
    about: "Part of the team patients meet at the clinic, for check-ups, treatment and straight answers to their questions.",
  },
];

/** Wording must match the public Google review exactly.
 *  Set `approved: true` once the clinic has checked it and the patient has
 *  agreed to be quoted. The live site shows approved reviews only. */
const allReviews: { quote: string; author: string; approved: boolean }[] = [
  {
    quote: "Dr. Binali is an excellent dentist with a gentle touch and skilled hands. She has been our family dentist.",
    author: "Prateek D.",
    approved: false,
  },
  {
    quote: "The clinic is welcoming, extremely hygienic, and equipped with advanced, high-tech equipment.",
    author: "Medha M. S.",
    approved: false,
  },
  {
    quote: "Visited for my 8-year-old daughter. The dental images and scans were done in-house.",
    author: "Akhilesh J.",
    approved: false,
  },
];
export const reviews = allReviews.filter((r) => !isLive || r.approved);
