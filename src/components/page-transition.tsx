"use client";

import * as m from "framer-motion/m";
import { usePathname } from "next/navigation";
import { useState } from "react";

/** A midnight sheet lifts off the new page after each navigation.
 *  Never shown on first load, so it cannot delay the first paint. */
export function PageTransition() {
  const pathname = usePathname();
  const [firstPath] = useState(pathname);
  const [moved, setMoved] = useState(false);
  if (!moved && pathname !== firstPath) setMoved(true);
  if (!moved) return null;

  return (
    <m.div
      key={pathname}
      aria-hidden
      className="night pointer-events-none fixed inset-0 z-[90] motion-reduce:hidden"
      initial={{ clipPath: "inset(0% 0% 0% 0% round 0px)" }}
      animate={{ clipPath: "inset(0% 0% 100% 0% round 0px 0px 80px 80px)" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.05 }}
    />
  );
}
