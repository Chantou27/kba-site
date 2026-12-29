import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { CITY } from "@/lib/contact";
import { servicePages } from "@/lib/services-pages";
import { PageHero } from "@/components/PageHero";
import Process from "@/components/Process";
import Reveal from "@/components/Reveal";

const texts = {
  fr: {
    title: "À propos de KBA Designs & Prints",
    subtitle: "Simplicity with Creativity : une agence de design, d'impression et de branding basée à Yaoundé.",
    eyebrow: "Notre histoire",
    storyTitle: "Qui sommes-nous ?",
    story: [
      `KBA Designs & Prints est une agence de design, d'impression et de branding installée à ${CITY}.`,
      "Nous accompagnons les entreprises, les associations et les particuliers qui veulent une image soignée : des supports imprimés aux solutions numériques, vous avez un seul interlocuteur du début à la fin.",
    ],
    facts: [
      { big: "7", small: "familles de services" },
      { big: "1", small: "seul interlocuteur" },
      { big: "Yaoundé", small: "services sur place" },
    ],
    servicesTitle: "Ce que nous faisons",
    valuesEyebrow: "Nos valeurs",
    valuesTitle: "Nos engagements",
    values: [
      { t: "Simplicité", d: "Un échange clair, un devis sur mesure et un suivi sans complication." },
      { t: "Créativité", d: "Des idées adaptées à votre activité, pour une marque qui se démarque." },
      { t: "Qualité", d: "Un soin particulier apporté à chaque impression et à chaque détail." },
      { t: "Proximité", d: "Une équipe disponible, joignable facilement par WhatsApp, téléphone ou en atelier." },
    ],
    cta: "Commencer mon projet",
    ctaTitle: "Travaillons ensemble",
    ctaText: "Parlez-nous de votre projet, nous vous répondons rapidement.",
  },
  en: {
    title: "About KBA Designs & Prints",
    subtitle: "Simplicity with Creativity: a design, printing and branding agency based in Yaoundé.",
    eyebrow: "Our story",
    storyTitle: "Who we are",
    story: [
      `KBA Designs & Prints is a design, printing and branding agency based in ${CITY}.`,
      "We support companies, associations and individuals who want a polished image: from printed materials to digital solutions, you deal with a single contact from start to finish.",
    ],
    facts: [
      { big: "7", small: "service families" },
      { big: "1", small: "single point of contact" },
      { big: "Yaoundé", small: "on-site services" },
    ],
    servicesTitle: "What we do",
    valuesEyebrow: "Our values",
    valuesTitle: "Our commitments",
    values: [
      { t: "Simplicity", d: "Clear communication, a tailor-made quote and hassle-free follow-up." },
      { t: "Creativity", d: "Ideas adapted to your business, for a brand that stands out." },
      { t: "Quality", d: "Special care given to every print and every detail." },
      { t: "Proximity", d: "A team that is easy to reach by WhatsApp, phone or in our workshop." },
    ],
    cta: "Get Started",
    ctaTitle: "Let's work together",
    ctaText: "Tell us about your project, we will reply quickly.",
  },
};

// Une icône par valeur (même ordre que "values")
const valueIcons = [
  "M5 12h14M13 6l6 6-6 6",
  "m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7Z",
  "M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6ZM9 12l2 2 4-4",
  "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: texts[lang].title, description: texts[lang].subtitle };
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = texts[lang];
  const slogan = "SIMPLICITY WITH CREATIVITY";

  return (
    <>
      <PageHero title={t.title} subtitle={t.subtitle} />

      {/* Histoire + carte de chiffres vrais */}
      <section className="relative overflow-hidden px-4 py-14 md:py-20">
        <div className="kba-blob pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-violet/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
          <Reveal from="left">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-magenta">{t.eyebrow}</p>
            <h2 className="text-3xl font-extrabold text-balance md:text-4xl">{t.storyTitle}</h2>
            {t.story.map((p) => (
              <p key={p} className="mt-4 leading-relaxed text-muted">{p}</p>
            ))}
          </Reveal>

          <Reveal from="right">
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#4b2d73] via-[#6e2f6b] to-[#5e2a3b] p-8 text-white shadow-2xl shadow-magenta/20">
              <div className="kba-blob pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-magenta/40 blur-2xl" />
              <div className="relative flex items-center gap-4">
                <span className="kba-pulse grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-magenta to-bordeaux text-lg font-extrabold">KBA</span>
                <div>
                  <p className="font-extrabold">KBA Designs & Prints</p>
                  <p className="text-sm text-or">Simplicity with Creativity</p>
                </div>
              </div>
              <ul className="relative mt-8 grid grid-cols-3 gap-3 text-center">
                {t.facts.map((f, i) => (
                  <li key={f.small} className="rounded-2xl bg-white/10 px-2 py-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/15" style={{ transitionDelay: `${i * 40}ms` }}>
                    <p className="text-xl font-extrabold text-or sm:text-2xl">{f.big}</p>
                    <p className="mt-1 text-[11px] leading-tight text-white/80 sm:text-xs">{f.small}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bandeau qui défile */}
      <div className="overflow-hidden bg-gradient-to-r from-violet via-magenta to-bordeaux py-4 text-white" aria-hidden="true">
        <div className="kba-marquee flex whitespace-nowrap text-lg font-extrabold tracking-[0.25em] sm:text-2xl">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="px-6">{slogan} <span className="text-or">✦</span></span>
          ))}
        </div>
      </div>

      {/* Ce que nous faisons : 7 services cliquables */}
      <section className="px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-8 text-center">
            <h2 className="text-3xl font-extrabold md:text-4xl">{t.servicesTitle}</h2>
          </Reveal>
          <ul className="flex flex-wrap justify-center gap-3">
            {servicePages[lang].map((s, i) => (
              <li key={s.slug}>
                <Reveal from="zoom" delay={i * 70}>
                  <Link
                    href={`/${lang}/services/${s.slug}`}
                    className="btn-press inline-block rounded-full border border-line bg-card px-5 py-2.5 text-sm font-semibold transition duration-300 hover:-translate-y-1 hover:border-magenta hover:text-magenta hover:shadow-lg"
                  >
                    {s.title}
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Valeurs */}
      <section className="bg-card px-4 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-magenta">{t.valuesEyebrow}</p>
            <h2 className="text-3xl font-extrabold md:text-4xl">{t.valuesTitle}</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.values.map((v, i) => (
              <Reveal key={v.t} from={i % 2 ? "right" : "left"} delay={i * 100} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl border border-line bg-background p-6 transition duration-300 hover:-translate-y-2 hover:border-magenta/60 hover:shadow-2xl hover:shadow-magenta/15">
                  <span className="pointer-events-none absolute -right-2 -top-4 select-none text-8xl font-extrabold text-magenta/5 transition duration-500 group-hover:scale-125 group-hover:text-magenta/10">{i + 1}</span>
                  <span className="kba-float relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#4b2d73] via-[#6e2f6b] to-[#b3237f] text-white shadow-lg" style={{ animationDelay: `${i * 0.5}s` }}>
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={valueIcons[i]} /></svg>
                  </span>
                  <h3 className="relative mt-4 text-lg font-bold text-magenta">{v.t}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted">{v.d}</p>
                  <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-violet via-magenta to-or transition-all duration-500 group-hover:w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process lang={lang} />

      {/* Appel final */}
      <section className="px-4 py-14 md:py-20">
        <Reveal from="zoom" className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#4b2d73] via-[#6e2f6b] to-[#5e2a3b] p-10 text-center text-white shadow-2xl shadow-magenta/20">
            <div className="kba-blob pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-magenta/40 blur-2xl" />
            <h2 className="relative text-2xl font-extrabold sm:text-3xl">{t.ctaTitle}</h2>
            <p className="relative mx-auto mt-2 max-w-md text-white/85">{t.ctaText}</p>
            <Link href={`/${lang}/devis`} className="btn-shine btn-press relative mt-6 inline-block rounded-full bg-or px-8 py-3 text-sm font-bold text-black transition hover:scale-105">
              {t.cta}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}