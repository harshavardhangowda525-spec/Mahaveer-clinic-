import type { StaticImageData } from "next/image";
import children from "@/images/children.jpg";
import cleaning from "@/images/cleaning.jpg";
import clinicInterior from "@/images/clinic-interior.jpg";
import consultation from "@/images/consultation.jpg";
import cosmetic from "@/images/cosmetic.jpg";
import crowns from "@/images/crowns.jpg";
import equipment from "@/images/equipment.jpg";
import fillings from "@/images/fillings.jpg";
import gumCare from "@/images/gum-care.jpg";
import hero from "@/images/hero.jpg";
import hygiene from "@/images/hygiene.jpg";
import implants from "@/images/implants.jpg";
import patientExperience from "@/images/patient-experience.jpg";
import reception from "@/images/reception.jpg";
import rootCanal from "@/images/root-canal.jpg";
import scan from "@/images/scan.jpg";
import team from "@/images/team.jpg";
import treatmentRoom from "@/images/treatment-room.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** CSS object-position, for tight crops. */
  position?: string;
  /** true = stock photo. The site then labels it "Illustrative photo".
   *  Set to false (or delete the line) once the real clinic photo is in. */
  temporary?: boolean;
};

/** To swap in a real photo: overwrite the file in src/images (keep the name),
 *  update the alt text here, and remove `temporary: true`. */
export const photos = {
  hero: { src: hero, alt: "A dentist in blue scrubs treating a patient who is lying back in a dental chair", position: "30% 50%", temporary: true },
  clinicInterior: { src: clinicInterior, alt: "Bright dental surgery with a chair in front and two people talking at a desk", temporary: true },
  reception: { src: reception, alt: "Visitors speaking with a receptionist at a clinic front desk", temporary: true },
  equipment: { src: equipment, alt: "Row of dental handpieces on a treatment unit", temporary: true },
  team: { src: team, alt: "A dentist working through a dental microscope", temporary: true },
  treatmentRoom: { src: treatmentRoom, alt: "Dental chair reclined in a clean, light treatment room", temporary: true },
  patientExperience: { src: patientExperience, alt: "A dentist showing a seated patient something on a tablet", position: "35% 50%", temporary: true },
  hygiene: { src: hygiene, alt: "Dental instruments sealed in sterilisation pouches", temporary: true },
  consultation: { src: consultation, alt: "A dentist sitting beside a patient, talking before treatment", position: "60% 50%", temporary: true },
  scan: { src: scan, alt: "A person studying a dental X-ray at a desk", temporary: true },
  rootCanal: { src: rootCanal, alt: "Close view of a patient's teeth being examined with a mirror and probe", position: "70% 50%", temporary: true },
  fillings: { src: fillings, alt: "A curing light setting a filling while the patient wears protective glasses", position: "55% 50%", temporary: true },
  crowns: { src: crowns, alt: "A single dental crown standing next to a model of the jaw", position: "50% 60%", temporary: true },
  cleaning: { src: cleaning, alt: "Close view of clean teeth being checked with a dental mirror", temporary: true },
  implants: { src: implants, alt: "Model of a dental implant set between natural teeth", position: "60% 50%", temporary: true },
  gumCare: { src: gumCare, alt: "A gloved hand lifting a scaling handpiece from its holder", position: "50% 60%", temporary: true },
  children: { src: children, alt: "A dentist examining a young boy's teeth", position: "75% 50%", temporary: true },
  cosmetic: { src: cosmetic, alt: "A smiling patient looking at her teeth in a hand mirror", position: "60% 50%", temporary: true },
} satisfies Record<string, Photo>;

export const hasTemporaryPhotos = Object.values(photos).some((p: Photo) => p.temporary);

export const gallery: { photo: Photo; title: string }[] = [
  { photo: photos.clinicInterior, title: "Clinic interior" },
  { photo: photos.reception, title: "Reception" },
  { photo: photos.equipment, title: "Dental equipment" },
  { photo: photos.team, title: "Clinical team" },
  { photo: photos.treatmentRoom, title: "Treatment room" },
  { photo: photos.patientExperience, title: "Patient experience" },
];
