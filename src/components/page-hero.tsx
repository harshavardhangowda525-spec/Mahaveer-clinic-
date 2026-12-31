import Link from "next/link";
import type { Photo as PhotoData } from "@/content/photos";
import { ArchTeeth } from "./arch";
import { Photo } from "./photo";

export function PageHero({ title, intro, photo, parent, children }: {
  title: string; intro: string; photo?: PhotoData; parent?: { href: string; label: string }; children?: React.ReactNode;
}) {
  return (
    <section className="night on-dark relative overflow-hidden">
      <div className={`shell relative grid gap-12 pb-16 pt-36 lg:pb-24 lg:pt-44 ${photo ? "items-center lg:grid-cols-[1.15fr_1fr] lg:gap-20" : ""}`}>
        <div className="max-w-3xl">
          {parent && <p className="appear mb-6"><Link href={parent.href} className="link text-ivory/80">{parent.label}</Link></p>}
          <h1 className="display-xl"><span className="line-mask"><span className="rise">{title}</span></span></h1>
          <p className="appear mt-7 max-w-xl text-lg text-ivory/85 lg:text-xl lg:leading-relaxed" style={{ "--i": 3 } as React.CSSProperties}>{intro}</p>
          {children && <div className="appear mt-9 flex flex-wrap gap-3" style={{ "--i": 4 } as React.CSSProperties}>{children}</div>}
        </div>
        {photo ? (
          <div className="relative aspect-[4/3] overflow-hidden rounded-card"><Photo photo={photo} sizes="(min-width: 64rem) 45vw, 100vw" hero label /></div>
        ) : (
          <svg viewBox="0 0 100 60" aria-hidden className="pointer-events-none absolute -bottom-10 right-0 hidden w-[36rem] opacity-25 lg:block">
            <ArchTeeth cx={50} cy={60} rx={44} ry={50} depth={8} className="fill-gold" animated />
          </svg>
        )}
      </div>
    </section>
  );
}
