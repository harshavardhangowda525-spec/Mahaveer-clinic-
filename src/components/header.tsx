"use client";

import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { clinic, navigation, telHref } from "@/content/site";
import { Mark } from "./arch";

export function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 500); last = y; }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const button = toggle.current;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;
      const items = [button, ...(panel.current?.querySelectorAll<HTMLElement>("a") ?? [])].filter(Boolean) as HTMLElement[];
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? i - 1 : i + 1;
      e.preventDefault();
      items[(next + items.length) % items.length].focus();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      button?.focus();
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const marker = hovered ?? navigation.find((n) => isActive(n.href))?.href ?? null;

  return (
    <header
      className={`on-dark fixed inset-x-0 top-0 z-[70] text-ivory transition-transform duration-500 ease-silk focus-within:translate-y-0 ${hidden && !open ? "-translate-y-full" : ""}`}
    >
      <div className={`absolute inset-0 -z-10 border-b border-white/10 bg-midnight/85 backdrop-blur-xl transition-opacity duration-500 ${solid || open ? "opacity-100" : "opacity-0"}`} />
      <div className="shell flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Mark className="h-9 w-auto text-gold" />
          <span className="leading-none">
            <span className="block font-display text-[1.45rem]">Mahaveer</span>
            <span className="mt-1 block text-[0.8rem] text-ivory/75">Dental Clinic</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center" onMouseLeave={() => setHovered(null)}>
            {navigation.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  onMouseEnter={() => setHovered(n.href)}
                  className="relative block px-4 py-3 text-[0.98rem] font-medium"
                >
                  {marker === n.href && (
                    <m.span layoutId="nav-pill" className="absolute inset-x-0 inset-y-1 -z-10 rounded-full bg-white/12" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
                  )}
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a href={telHref} className="hidden items-center gap-2 text-[0.98rem] font-medium xl:flex">
            <Phone className="size-4 text-gold" aria-hidden /> <span className="link">{clinic.phoneDisplay}</span>
          </a>
          <Link href="/contact#book" data-magnetic className="btn btn-gold !hidden !min-h-12 !px-6 sm:!inline-flex" onClick={() => setOpen(false)}>
            Book a visit
          </Link>
          <button
            ref={toggle} type="button" onClick={() => setOpen((v) => !v)}
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-12 place-items-center rounded-full border border-white/25 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            ref={panel} id="mobile-menu"
            className="night absolute inset-x-0 top-20 h-[calc(100dvh-5rem)] overflow-y-auto lg:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }} animate={{ clipPath: "inset(0% 0% 0% 0%)" }} exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Mobile" className="shell flex min-h-full flex-col justify-between gap-6 py-6">
              <ul>
                {[{ href: "/", label: "Home" }, ...navigation].map((n, i) => (
                  <m.li key={n.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 + i * 0.05, duration: 0.5 }}>
                    <Link href={n.href} onClick={() => setOpen(false)} className="block border-b border-white/12 py-2.5 font-display text-[1.75rem] leading-tight">
                      {n.label}
                    </Link>
                  </m.li>
                ))}
              </ul>
              <div className="grid gap-3">
                <Link href="/contact#book" onClick={() => setOpen(false)} className="btn btn-gold">Book an appointment</Link>
                <a href={telHref} className="btn btn-line"><Phone className="size-4" aria-hidden /> {clinic.phoneDisplay}</a>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
