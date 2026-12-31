"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { photos, type Photo as PhotoData } from "@/content/photos";
import { Photo } from "./photo";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const reasons: { title: string; text: string; photo: PhotoData }[] = [
  { title: "Experienced dental professionals", text: "Dr. Binali Mehta and Dr. Bhavya look after you in person, from the first check to the last.", photo: photos.team },
  { title: "A patient-first approach", text: "You are asked what is bothering you before anyone reaches for an instrument.", photo: photos.consultation },
  { title: "Modern diagnostic facilities", text: "A Google reviewer mentions having dental images and scans done in-house, without a trip elsewhere.", photo: photos.scan },
  { title: "A focus on hygiene", text: "Clean instruments and surfaces for every patient, at every visit.", photo: photos.hygiene },
  { title: "Comfortable family visits", text: "Children, parents and grandparents can all be seen in the same place.", photo: photos.children },
  { title: "Transparent explanations", text: "You hear what was found, what your choices are and what each involves, before you decide.", photo: photos.patientExperience },
];

export function WhyChoose() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>("[data-reason]").forEach((el, i) =>
      ScrollTrigger.create({ trigger: el, start: "top 58%", end: "bottom 58%", onToggle: (s) => s.isActive && setActive(i) }),
    );
  }, { scope: root });

  return (
    <section aria-labelledby="why-title" className="night on-dark band">
      <div ref={root} className="shell grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:h-[calc(100svh-9rem)] lg:max-h-[46rem]">
          <div className="flex h-full flex-col gap-10">
            <h2 id="why-title" data-split className="display-xl">Why families choose Mahaveer</h2>
            <div className="relative hidden min-h-0 flex-1 overflow-hidden rounded-card bg-navy lg:block">
              {reasons.map((r, i) => (
                <div key={r.title} aria-hidden={i !== active} className={`absolute inset-0 transition-[opacity,scale] duration-1000 ease-silk ${i === active ? "opacity-100" : "scale-[1.05] opacity-0"}`}>
                  <Photo photo={r.photo} sizes="60vw" label />
                </div>
              ))}
            </div>
          </div>
        </div>
        <ol className="lg:py-[14vh]">
          {reasons.map((r, i) => (
            <li key={r.title} data-reason className="border-t border-white/15 py-8 last:border-b lg:py-11">
              <div className={`transition-opacity duration-500 ${i === active ? "" : "lg:opacity-55"}`}>
                <h3 className={`display-lg transition-colors duration-500 ${i === active ? "lg:text-gold" : ""}`}>{r.title}</h3>
                <p className="mt-4 max-w-lg text-lg text-ivory/85">{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
