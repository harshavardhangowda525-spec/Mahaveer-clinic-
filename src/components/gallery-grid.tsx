"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gallery } from "@/content/photos";
import { Photo, PhotoLabel } from "./photo";

const layout = [
  "col-span-2 aspect-[4/3] lg:col-span-7 lg:row-span-2 lg:aspect-auto",
  "lg:col-span-5 aspect-square lg:aspect-[16/10]",
  "lg:col-span-5 aspect-square lg:aspect-[16/10]",
  "lg:col-span-4 aspect-square lg:aspect-[4/3]",
  "lg:col-span-4 aspect-square lg:aspect-[4/3]",
  "col-span-2 aspect-[4/3] lg:col-span-4",
];

export function GalleryGrid() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [[index, direction], setState] = useState<[number | null, number]>([null, 1]);
  const go = (d: number) => setState(([i]) => [i === null ? null : (i + d + gallery.length) % gallery.length, d]);
  const isOpen = index !== null;
  const item = isOpen ? gallery[index] : null;

  useEffect(() => {
    const el = dialog.current;
    if (!el || !isOpen) return;
    el.showModal();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const arrow = "grid size-13 place-items-center rounded-full border border-white/35 bg-midnight/60 transition-colors duration-300 hover:bg-gold hover:text-midnight";

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-12 lg:gap-5">
        {gallery.map(({ photo, title }, i) => (
          <li key={title} data-unveil className={`relative overflow-hidden rounded-card ${layout[i] ?? "lg:col-span-4 aspect-[4/3]"}`}>
            <button type="button" onClick={() => setState([i, 1])} className="on-dark group absolute inset-0 size-full text-left text-ivory focus-visible:-outline-offset-4 focus-visible:outline-gold">
              <span className="absolute inset-0 transition-transform duration-[1.4s] ease-silk group-hover:scale-105"><Photo photo={photo} sizes={i === 0 ? "(min-width: 64rem) 58vw, 100vw" : "(min-width: 64rem) 40vw, 50vw"} /></span>
              <span className="absolute inset-0 bg-linear-to-t from-midnight/85 via-midnight/10 via-50% to-transparent" />
              <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-5">
                <span>
                  <span className="block font-display text-lg leading-tight sm:text-2xl"><span className="sr-only">Open photo: </span>{title}</span>
                  {photo.temporary && <span className="mt-1 block text-xs text-ivory/85 sm:text-sm">Illustrative photo</span>}
                </span>
                <span aria-hidden className="hidden size-11 shrink-0 place-items-center rounded-full bg-gold text-midnight opacity-0 transition-all duration-500 ease-silk group-hover:opacity-100 group-focus-visible:opacity-100 sm:grid sm:translate-y-3 sm:group-hover:translate-y-0"><Expand className="size-4" /></span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog} aria-label="Photo viewer" onClose={() => setState([null, 1])}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-4 text-ivory backdrop:bg-midnight/95 sm:p-8"
      >
        {item && (
          <div className="pointer-events-none mx-auto flex h-full max-w-6xl flex-col gap-4 *:pointer-events-auto">
            <div className="flex justify-end">
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close photo viewer" className={arrow}><X className="size-5" aria-hidden /></button>
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-card">
              <AnimatePresence initial={false} custom={direction}>
                <m.div
                  key={index} className="absolute inset-0" custom={direction}
                  variants={{ enter: (d: number) => ({ opacity: 0, x: d * 90 }), center: { opacity: 1, x: 0 }, exit: (d: number) => ({ opacity: 0, x: d * -90 }) }}
                  initial="enter" animate="center" exit="exit" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image src={item.photo.src} alt={item.photo.alt} fill sizes="(min-width: 72rem) 72rem, 100vw" loading="eager" placeholder="blur" className="object-contain" />
                </m.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-between gap-4">
              <div aria-live="polite" className="flex flex-wrap items-center gap-3">
                <p className="font-display text-xl sm:text-2xl">{item.title}</p>
                <PhotoLabel photo={item.photo} className="border border-white/30" />
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={arrow}><ArrowLeft className="size-5" aria-hidden /></button>
                <button type="button" onClick={() => go(1)} aria-label="Next photo" className={arrow}><ArrowRight className="size-5" aria-hidden /></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
