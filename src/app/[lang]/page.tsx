import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/lib/i18n";
import Services from "@/components/Services";
import ValueProposition from "@/components/ValueProposition";
import Process from "@/components/Process";
import PacksMensuels from "@/components/PacksMensuels";
import Advantages from "@/components/Advantages";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <>
      <section className="relative overflow-hidden py-24 text-white sm:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-bg.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1f0a38]/90 via-[#3b1566]/80 to-[#b3237f]/65" />

        <div className="kba-blob pointer-events-none absolute -left-16 top-8 h-64 w-64 rounded-full bg-magenta/40 blur-3xl" />
        <div className="kba-blob pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-or/25 blur-3xl [animation-delay:-4s]" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:text-left">
          <span className="kba-rise inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-or backdrop-blur">
            {dict.hero.tagline}
          </span>

          <h1
            style={{ animationDelay: "0.15s" }}
            className="kba-rise mt-6 max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl"
          >
            {dict.hero.title1} {dict.hero.title2}
          </h1>

          <p
            style={{ animationDelay: "0.3s" }}
            className="kba-rise mt-6 max-w-xl text-base text-white/85 sm:text-lg"
          >
            {dict.hero.text}
          </p>

          <div
            style={{ animationDelay: "0.45s" }}
            className="kba-rise mt-8 flex flex-wrap justify-center gap-4 sm:justify-start"
          >
            <Link
              href={`/${lang}/devis`}
              className="btn-shine btn-press rounded-full bg-or px-7 py-3.5 text-sm font-bold text-[#1f0a38] shadow-lg transition hover:-translate-y-0.5 hover:bg-white"
            >
              {dict.hero.cta1}
            </Link>
            <a
              href="#services"
              className="rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              {dict.hero.cta2}
            </a>
          </div>
        </div>
      </section>

      <ValueProposition lang={lang} />
      <Services services={dict.services} lang={lang} />
      <Process lang={lang} />
      <PacksMensuels lang={lang} />
      <Advantages lang={lang} />
      <Testimonials lang={lang} />
      <Faq lang={lang} />
    </>
  );
}