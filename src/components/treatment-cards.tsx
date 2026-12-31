import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { hasTemporaryPhotos } from "@/content/photos";
import { treatments } from "@/content/treatments";
import { Photo } from "./photo";

/** 12-column rhythm that repeats every six cards: wide, narrow, narrow, narrow, narrow, wide. */
const spans = ["lg:col-span-6", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-6"];
function spanFor(i: number, total: number) {
  const left = total - Math.floor(i / 6) * 6;
  if (left < 6 && left !== 3) return left === 1 ? "lg:col-span-12" : left % 2 === 0 ? "lg:col-span-6" : i % 6 === 0 ? "lg:col-span-12" : "lg:col-span-6";
  return spans[i % 6];
}

export function TreatmentCards() {
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
        {treatments.map((t, i) => {
          const span = spanFor(i, treatments.length);
          const wide = span !== "lg:col-span-3";
          return (
            <li key={t.slug} data-reveal className={span}>
              <article className="on-dark group relative isolate flex h-[25rem] flex-col justify-end overflow-hidden rounded-card bg-midnight p-6 text-ivory shadow-card lg:h-[29rem] lg:p-7">
                <div className="absolute inset-0 -z-20 transition-transform duration-[1.4s] ease-silk group-hover:scale-[1.06]">
                  <Photo photo={t.photo} sizes={wide ? "(min-width: 64rem) 50vw, (min-width: 40rem) 50vw, 100vw" : "(min-width: 64rem) 50vw, (min-width: 40rem) 60vw, 110vw"} />
                </div>
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-midnight from-15% via-midnight/72 via-34% to-transparent to-66%" />
                <div className="absolute inset-0 -z-10 bg-midnight/45 opacity-0 transition-opacity duration-700 group-focus-within:opacity-100 group-hover:opacity-100" />
                <h3 className="display-md">
                  <Link href={`/treatments/${t.slug}`} className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-gold">{t.name}</Link>
                </h3>
                <p className="mt-2.5 max-w-sm text-ivory/85">{t.short}</p>
                <div className="reveal-row mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span aria-hidden className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-gold">
                    Learn more <ArrowUpRight className="size-4 transition-transform duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <Link
                    href={`/contact?treatment=${t.slug}#book`} aria-label={`Book an appointment for ${t.name}`}
                    className="relative z-10 inline-flex min-h-11 items-center rounded-full border border-white/40 px-5 font-semibold transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-midnight"
                  >
                    Book
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      {hasTemporaryPhotos && <p className="mt-6 text-sm text-slate">Treatment photos are illustrative and do not show the clinic or its patients.</p>}
    </>
  );
}
