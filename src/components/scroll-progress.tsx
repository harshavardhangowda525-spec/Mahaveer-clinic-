"use client";

import { useScroll, useMotionValueEvent } from "framer-motion";
import * as m from "framer-motion/m";
import { useState } from "react";
import { archTeeth } from "@/lib/arch";

const teeth = archTeeth(36, 52, 29, 44);

/** Scroll progress: sixteen teeth light up around the arch on wide screens,
 *  a gold hairline on small ones. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const [lit, setLit] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setLit(Math.round(v * 16)));

  return (
    <div aria-hidden>
      <m.div className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gold xl:hidden" style={{ scaleX: scrollYProgress }} />
      <svg
        viewBox="0 0 72 60"
        className={`fixed bottom-6 left-6 z-40 hidden w-16 rounded-2xl bg-midnight/90 p-2 transition-opacity duration-500 xl:block ${lit > 0 ? "opacity-100" : "opacity-0"}`}
      >
        {teeth.map((t, i) => (
          <rect
            key={i} x={-t.w / 2} y={-4} width={t.w} height={8} rx={2.6}
            transform={`translate(${t.x} ${t.y}) rotate(${t.r})`}
            className={`transition-[fill] duration-300 ${i < lit ? "fill-gold" : "fill-white/25"}`}
          />
        ))}
      </svg>
    </div>
  );
}
