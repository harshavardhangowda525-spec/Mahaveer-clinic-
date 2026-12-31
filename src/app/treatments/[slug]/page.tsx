import { ArrowRight, Check, Phone, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { telHref } from "@/content/site";
import { treatments } from "@/content/treatments";
import { breadcrumbs, JsonLd } from "@/lib/json-ld";

export const dynamicParams = false;
export const generateStaticParams = () => treatments.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/treatments/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = treatments.find((x) => x.slug === slug);
  if (!t) return {};
  return { title: `${t.name} in Rajajinagar, Bengaluru`, description: `${t.short} Signs to look for, what to expect and aftercare, from Mahaveer Dental Clinic in Rajajinagar.` };
}

export default async function TreatmentPage({ params }: PageProps<"/treatments/[slug]">) {
  const { slug } = await params;
  const index = treatments.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const t = treatments[index];
  const next = treatments[(index + 1) % treatments.length];

  return (
    <>
      <JsonLd data={breadcrumbs([["Home", "/"], ["Treatments", "/treatments"], [t.name, `/treatments/${t.slug}`]])} />
      <PageHero title={t.name} intro={t.intro} photo={t.photo} parent={{ href: "/treatments", label: "All treatments" }}>
        <Link href={`/contact?treatment=${t.slug}#book`} data-magnetic className="btn btn-gold">Book an appointment <ArrowRight className="btn-arrow size-4" aria-hidden /></Link>
        <a href={telHref} data-magnetic className="btn btn-line"><Phone className="size-4" aria-hidden /> Call the clinic</a>
      </PageHero>

      <section aria-labelledby="signs" className="bg-ivory band">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <h2 id="signs" data-split className="display-lg">When to have it looked at</h2>
          <ul>
            {t.signs.map((s) => (
              <li key={s} data-reveal className="flex gap-4 border-t border-ink/15 py-5 text-lg last:border-b"><Check className="mt-1 size-5 shrink-0 text-bronze" aria-hidden />{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps" className="bg-paper band">
        <div className="shell">
          <h2 id="steps" data-split className="display-lg">What usually happens</h2>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:flex">
            {t.steps.map((s, i) => (
              <li key={s.title} data-reveal className="border-t-2 border-gold pt-6 lg:flex-1">
                <p aria-hidden className="font-display text-5xl leading-none text-blue">{i + 1}</p>
                <h3 className="display-md mt-5">{s.title}</h3>
                <p className="mt-2 text-slate">{s.text}</p>
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-16 grid gap-4 rounded-card bg-mist p-7 sm:p-10 lg:grid-cols-[1fr_1.8fr] lg:gap-12">
            <h2 className="display-md">Looking after it</h2>
            <p className="text-lg">{t.aftercare}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="faqs" className="bg-ivory band">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <h2 id="faqs" data-split className="display-lg">Common questions</h2>
          <div data-reveal>
            {t.faqs.map((f) => (
              <details key={f.q} className="group border-t border-ink/15 last:border-b">
                <summary className="flex list-none items-center justify-between gap-6 py-6 font-display text-xl leading-snug sm:text-2xl [&::-webkit-details-marker]:hidden">
                  {f.q}<Plus className="size-6 shrink-0 text-bronze transition-transform duration-500 ease-silk group-open:rotate-45" aria-hidden />
                </summary>
                <p className="max-w-2xl pb-7 text-lg text-slate">{f.a}</p>
              </details>
            ))}
            <p className="mt-8 text-sm text-slate">This page is general information. Your dentist will advise you after an examination.</p>
          </div>
        </div>
      </section>

      {next.slug !== t.slug && (
        <Link href={`/treatments/${next.slug}`} className="group block bg-sand py-16 lg:py-20">
          <span className="shell flex items-center justify-between gap-6">
            <span><span className="block text-slate">Next treatment</span><span className="display-lg mt-1 block font-display leading-tight">{next.name}</span></span>
            <ArrowRight className="size-9 shrink-0 text-bronze transition-transform duration-700 ease-silk group-hover:translate-x-3" aria-hidden />
          </span>
        </Link>
      )}
    </>
  );
}
