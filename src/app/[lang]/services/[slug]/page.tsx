import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { servicePages } from "@/lib/services-pages";
import { serviceDetailImages } from "@/lib/services-data";
import { projects } from "@/lib/projects";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { cta } from "@/lib/labels";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { PageHero } from "@/components/PageHero";

export function generateStaticParams() {
  return servicePages.fr.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const s = servicePages[lang].find((x) => x.slug === slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: {
      canonical: `/${lang}/services/${slug}`,
      languages: { fr: `/fr/services/${slug}`, en: `/en/services/${slug}` },
    },
  };
}

const t = {
  fr: { offer: "Ce que nous faisons", forWho: "Pour qui ?", examples: "Exemples de réalisations", noExamples: "Découvrez l'ensemble de nos travaux dans le portfolio.", other: "Nos autres services", ctaTitle: "Un projet en tête ?", ctaText: "Décrivez-nous votre besoin, nous revenons vers vous avec une proposition adaptée.", home: "Accueil", services: "Services" },
  en: { offer: "What we do", forWho: "Who is it for?", examples: "Examples of our work", noExamples: "Discover all our work in the portfolio.", other: "Our other services", ctaTitle: "A project in mind?", ctaText: "Describe what you need and we will get back to you with a tailored proposal.", home: "Home", services: "Services" },
};

export default async function ServicePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const list = servicePages[lang];
  const index = list.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const s = list[index];
  const l = t[lang];
const examples = projects.filter((p) => p.category === s.category);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.metaDescription,
    url: `${SITE_URL}/${lang}/services/${slug}`,
    areaServed: "Yaoundé, Cameroun",
    provider: { "@type": "LocalBusiness", name: SITE_NAME, url: SITE_URL },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero title={s.title} subtitle={s.intro} />

      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <nav aria-label="Fil d'Ariane" className="mb-8 text-sm text-muted">
          <Link href={`/${lang}`} className="hover:text-magenta">{l.home}</Link> /{" "}
          <Link href={`/${lang}/services`} className="hover:text-magenta">{l.services}</Link> / <span className="text-foreground">{s.title}</span>
        </nav>

        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[2rem] border border-line">
            <Image src={serviceDetailImages[index]} alt={s.title} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold">{l.offer}</h2>
            <ul className="mt-5 space-y-4">
              {s.offers.map((o) => (
                <li key={o.t} className="rounded-2xl border border-line bg-card p-4">
                  <p className="font-bold text-magenta">{o.t}</p>
                  <p className="mt-1 text-muted">{o.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="mt-14 text-2xl font-extrabold">{l.forWho}</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {s.forWho.map((w) => (
            <li key={w} className="rounded-full border border-line bg-card px-5 py-2 text-sm font-semibold">{w}</li>
          ))}
        </ul>

        <h2 className="mt-14 text-2xl font-extrabold">{l.examples}</h2>
        {examples.length > 0 ? (
               <div className="mt-5">
            <ProjectCarousel
              items={examples.map((p) => ({ id: p.id, image: p.image, title: p.title[lang] }))}
              prevLabel={lang === "fr" ? "Précédent" : "Previous"}
              nextLabel={lang === "fr" ? "Suivant" : "Next"}
            />
          </div>
        ) : (
          <p className="mt-3 text-muted">{l.noExamples}</p>
        )}
        <Link href={`/${lang}/realisations`} className="mt-6 inline-block rounded-full border border-line px-6 py-3 text-sm font-semibold transition hover:border-magenta">
          {cta[lang].portfolio}
        </Link>

        <div className="mt-14 rounded-[2rem] bg-gradient-to-br from-[#4b2d73] via-[#6e2f6b] to-[#5e2a3b] p-10 text-center text-white">
          <h2 className="text-2xl font-extrabold">{l.ctaTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-white/85">{l.ctaText}</p>
          <Link href={`/${lang}/devis`} className="mt-6 inline-block rounded-full bg-or px-8 py-3 text-sm font-bold text-black transition hover:scale-105">
            {cta[lang].start}
          </Link>
        </div>

        <h2 className="mt-14 text-xl font-extrabold">{l.other}</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {list.filter((x) => x.slug !== slug).map((x) => (
            <li key={x.slug}>
              <Link href={`/${lang}/services/${x.slug}`} className="inline-block rounded-full border border-line px-4 py-2 text-sm transition hover:border-magenta hover:text-magenta">{x.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}