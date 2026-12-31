"use client";

import { animate, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { reviews } from "@/content/people";
import { clinic, googleReviews } from "@/content/site";

function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const still = useReducedMotion();
  useEffect(() => {
    if (!seen || still || !ref.current) return;
    const el = ref.current;
    const run = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => { el.textContent = v.toFixed(decimals); } });
    return () => { run.stop(); el.textContent = to.toFixed(decimals); };
  }, [seen, still, to, decimals]);
  return <span ref={ref} className="tabular-nums">{to.toFixed(decimals)}</span>;
}

const slide = {
  enter: (d: number) => ({ opacity: 0, x: d * 70 }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: d * -70 }),
};

export function Testimonials() {
  const [[index, direction], setState] = useState([0, 1]);
  const go = (d: number) => setState(([i]) => [(i + d + reviews.length) % reviews.length, d]);
  const review = reviews[index];

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="overflow-hidden bg-paper band">
      <div className="shell grid gap-14 lg:grid-cols-[1fr_1.7fr] lg:gap-24">
        <div>
          <h2 id="reviews-title" data-split className="display-lg">What patients say</h2>
          <div className="mt-10">
            <p className="font-display text-[clamp(5.5rem,11vw,9.5rem)] leading-[0.85] text-navy">
              <span className="sr-only">Rated {clinic.rating.value} out of 5</span>
              <span aria-hidden><CountUp to={clinic.rating.value} decimals={1} /><span className="text-[0.3em] text-slate">/5</span></span>
            </p>
            <div aria-hidden className="mt-6 flex gap-1.5">
              {[0, 1, 2, 3, 4].map((n) => (
                <m.span key={n} initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.25 + n * 0.09, type: "spring", stiffness: 320, damping: 18 }}>
                  <Star className="size-7 fill-gold text-gold" />
                </m.span>
              ))}
            </div>
            <p className="mt-4 text-lg"><CountUp to={clinic.rating.count} /> Google reviews</p>
          </div>
          <a href={googleReviews} target="_blank" rel="noopener noreferrer" data-magnetic className="btn btn-navy mt-8">Read more Google reviews <ArrowUpRight className="btn-arrow size-4" aria-hidden /></a>
        </div>

        {review && (
          <div role="group" aria-roledescription="carousel" aria-label="Patient reviews" className="flex min-h-[27rem] flex-col justify-between gap-10 rounded-card bg-ivory p-7 sm:p-12">
            <div className="grid flex-1 items-center" aria-live="polite">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <m.figure
                  key={index} custom={direction} variants={slide} initial="enter" animate="center" exit="exit"
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  drag={reviews.length > 1 ? "x" : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.18}
                  onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) go(info.offset.x < 0 ? 1 : -1); }}
                  className="touch-pan-y"
                >
                  <blockquote className="font-display text-[clamp(1.55rem,2.9vw,2.6rem)] leading-[1.28] text-navy">“{review.quote}”</blockquote>
                  <figcaption className="mt-7"><span className="font-semibold">{review.author}</span><span className="text-slate">, Google review</span></figcaption>
                </m.figure>
              </AnimatePresence>
            </div>
            {reviews.length > 1 && (
              <div className="flex items-center justify-between">
                <p className="tabular-nums text-slate"><span className="sr-only">Review </span>{index + 1} of {reviews.length}</p>
                <div className="flex gap-2">
                  {([[-1, "Previous review", ArrowLeft], [1, "Next review", ArrowRight]] as const).map(([d, label, Icon]) => (
                    <button key={label} type="button" onClick={() => go(d)} aria-label={label} className="grid size-13 place-items-center rounded-full border border-ink/30 transition-colors duration-300 hover:bg-midnight hover:text-ivory">
                      <Icon className="size-5" aria-hidden />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
