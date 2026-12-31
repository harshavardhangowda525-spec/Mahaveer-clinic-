"use client";

import { useSyncExternalStore } from "react";
import { openStatus } from "@/lib/time";

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 30_000);
  return () => clearInterval(id);
};
const snapshot = () => {
  const s = openStatus();
  return `${s.open ? 1 : 0}|${s.text}`;
};

export function OpenStatus({ className = "" }: { className?: string }) {
  const value = useSyncExternalStore(subscribe, snapshot, () => null);
  const [open, text] = value ? value.split("|") : ["0", "Mon to Sat, 10 AM to 2 PM and 4 PM to 8 PM"];
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span aria-hidden className={`size-2.5 shrink-0 rounded-full ${open === "1" ? "pulse-dot bg-[#6ed696]" : "bg-gold"}`} />
      {text}
    </span>
  );
}
