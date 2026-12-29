import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { servicesDetail } from "@/lib/services-data";
import { cta } from "@/lib/labels";
import { PageHero } from "@/components/PageHero";
import PacksMensuels from "@/components/PacksMensuels";
import Reveal from "@/components/Reveal";

const texts = {
  fr: { title: "Nos services", subtitle: "Impression, design, branding et solutions numériques : tout au même endroit.", ctaTitle: "Un projet en tête ?", ctaText: "Parlez-nous de votre idée, nous vous répondons rapidement." },
  en: { title: "Our services", subtitle: "Printing, design, branding and digital solutions: all in one place.", ctaTitle: "A project in mind?", ctaText: "Tell us about your idea, we will reply quickly." },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: texts[lang].title, description: texts[lang].subtitle };
}

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = texts[lang];

  return (
    <>
      <PageHero title={t.title} subtitle={t.subtitle} />
      <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 md:py-16">
        {servicesDetail[lang].map((s, i) => (
          <Reveal key={s.slug} from={i % 2 ? "right" : "left"}>
            <article id={s.slug} className="grid overflow-hidden rounded-[2rem] border border-line bg-card shadow-sm md:grid-cols-2">
              <div className={`relative min-h-64 ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={s.image} alt={s.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="p-7 sm:p-10">
                <h2 className="text-2xl font-extrabold">{s.title}</h2>
                <p className="mt-3 text-muted">{s.text}</p>
                <ul className="mt-5 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2"><span className="font-bold text-magenta">✓</span>{p}</li>
                  ))}
                </ul>
                <Link href={`/${lang}/services/${s.slug}`} className="btn-press mr-3 mt-7 inline-block rounded-full border border-line px-7 py-3 text-sm font-bold transition hover:border-magenta">
                  {cta[lang].details}
                </Link>
                <Link href={`/${lang}/devis`} className="btn-shine btn-press mt-7 inline-block rounded-full bg-gradient-to-r from-violet to-magenta px-7 py-3 text-sm font-bold text-white shadow transition hover:scale-105">
                  {cta[lang].start}
                </Link>
              </div>
            </article>
          </Reveal>
        ))}

        <div className="-mx-4 sm:mx-0"><PacksMensuels lang={lang} compact /></div>

        <div className="rounded-[2rem] bg-gradient-to-br from-[#4b2d73] via-[#6e2f6b] to-[#5e2a3b] p-10 text-center text-white">
          <h2 className="text-2xl font-extrabold">{t.ctaTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-white/85">{t.ctaText}</p>
          <Link href={`/${lang}/devis`} className="btn-shine btn-press mt-6 inline-block rounded-full bg-or px-8 py-3 text-sm font-bold text-black transition hover:scale-105">{cta[lang].start}</Link>
        </div>
      </section>
    </>
  );
}