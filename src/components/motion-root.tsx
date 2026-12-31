"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { usePathname } from "next/navigation";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/** Drives all scroll and pointer motion from data attributes, so sections can
 *  stay server components:
 *  data-split      headline lines rise from a mask
 *  data-reveal     element fades up; siblings arriving together are staggered
 *  data-unveil     photo frame opens like a curtain
 *  data-parallax   element drifts inside its frame (value = strength in %)
 *  data-depth      element shifts with the pointer inside a [data-scene]
 *  data-magnetic   button leans towards the pointer */
export function MotionRoot() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const belowFold = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-split]").filter(belowFold).forEach((el) => {
          SplitText.create(el, {
            type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 115, duration: 1.1, stagger: 0.09, ease: "power4.out",
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              }),
          });
        });

        const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]").filter(belowFold);
        if (reveals.length) {
          gsap.set(reveals, { autoAlpha: 0, y: 34 });
          ScrollTrigger.batch(reveals, {
            start: "top 90%", once: true,
            onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity,visibility" }),
          });
        }

        gsap.utils.toArray<HTMLElement>("[data-unveil]").filter(belowFold).forEach((el) => {
          gsap.from(el, {
            clipPath: "inset(100% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut", clearProps: "clipPath",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax) || 7;
          gsap.fromTo(el, { yPercent: -amount }, {
            yPercent: amount, ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      });

      mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
        const undo: (() => void)[] = [];
        const listen = (el: HTMLElement, type: "pointermove" | "pointerleave", fn: (e: PointerEvent) => void) => {
          el.addEventListener(type, fn);
          undo.push(() => el.removeEventListener(type, fn));
        };

        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
          const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
          const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
          listen(el, "pointermove", (e) => {
            const r = el.getBoundingClientRect();
            x((e.clientX - r.left - r.width / 2) * 0.22);
            y((e.clientY - r.top - r.height / 2) * 0.32);
          });
          listen(el, "pointerleave", () => { x(0); y(0); });
        });

        document.querySelectorAll<HTMLElement>("[data-scene]").forEach((scene) => {
          const layers = [...scene.querySelectorAll<HTMLElement>("[data-depth]")].map((el) => ({
            depth: Number(el.dataset.depth),
            x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3" }),
            y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3" }),
          }));
          listen(scene, "pointermove", (e) => {
            const dx = e.clientX / window.innerWidth - 0.5;
            const dy = e.clientY / window.innerHeight - 0.5;
            layers.forEach((l) => { l.x(dx * l.depth); l.y(dy * l.depth); });
          });
        });

        return () => undo.forEach((fn) => fn());
      });

      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
