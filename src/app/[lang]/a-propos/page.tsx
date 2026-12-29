import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { CITY } from "@/lib/contact";
import { PageHero } from "@/components/PageHero";

const texts = {
  fr: {
    title: "À propos de KBA Designs & Prints",
    subtitle: "Simplicity with Creativity : une agence de design, d'impression et de branding basée à Yaoundé.",
    storyTitle: "Qui sommes-nous ?",
    story: [
      `KBA Designs & Prints est une agence de design, d'impression et de branding installée à ${CITY}.`,
      "Nous accompagnons les entreprises, les associations et les particuliers qui veulent une image soignée : des supports imprimés aux solutions numériques, vous avez un seul interlocuteur du début à la fin.",
    ],
    valuesTitle: "Nos engagements",
    values: [
      { t: "Simplicité", d: "Un échange clair, un devis sur mesure et un suivi sans complication." },
      { t: "Créativité", d: "Des idées adaptées à votre activité, pour une marque qui se démarque." },
      { t: "Qualité", d: "Un soin particulier apporté à chaque impression et à chaque détail." },
      { t: "Proximité", d: "Une équipe disponible, joignable facilement par WhatsApp, téléphone ou en atelier." },
    ],
    cta: "Commencer mon projet", ctaTitle: "Travaillons ensemble",
  },
  en: {
    title: "About KBA Designs & Prints",
    subtitle: "Simplicity with Creativity: a design, printing and branding agency based in Yaoundé.",
    storyTitle: "Who we are",
    story: [
      `KBA Designs & Prints is a design, printing and branding agency based in ${CITY}.`,
      "We support companies, associations and individuals who want a polished image: from printed materials to digital solutions, you deal with a single contact from start to finish.",
    ],
    valuesTitle: "Our commitments",
    values: [
      { t: "Simplicity", d: "Clear communication, a tailor-made quote and hassle-free follow-up." },
      { t: "Creativity", d: "Ideas adapted to your business, for a brand that stands out." },
      { t: "Quality", d: "Special care given to every print and every detail." },
      { t: "Proximity", d: "A team that is easy to reach by WhatsApp, phone or in our workshop." },
    ],
    cta: "Get Started", ctaTitle: "Let's work together",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: texts[lang].title, description: texts[lang].subtitle };
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = texts[lang];

  return (
    <>
      <PageHero title={t.title} subtitle={t.subtitle} />
      <section className="mx-auto max-w-4xl px-4 py-12 md:py-16">
        <h2 className="text-2xl font-extrabold">{t.storyTitle}</h2>
        {t.story.map((p) => (
          <p key={p} className="mt-4 leading-relaxed text-muted">{p}</p>
        ))}

        <h2 className="mt-14 text-2xl font-extrabold">{t.valuesTitle}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {t.values.map((v) => (
            <div key={v.t} className="rounded-[2rem] border border-line bg-card p-6">
              <h3 className="text-lg font-bold text-magenta">{v.t}</h3>
              <p className="mt-2 text-muted">{v.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-[2rem] bg-gradient-to-br from-violet via-magenta to-bordeaux p-10 text-center text-white">
          <h2 className="text-2xl font-extrabold">{t.ctaTitle}</h2>
          <Link href={`/${lang}/devis`} className="mt-6 inline-block rounded-full bg-or px-8 py-3 text-sm font-bold text-black transition hover:scale-105">{t.cta}</Link>
        </div>
      </section>
    </>
  );
}