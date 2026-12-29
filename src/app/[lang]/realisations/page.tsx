import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { content } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { Gallery } from "@/components/Gallery";
import { CaseStudies } from "@/components/CaseStudies";


export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: content[lang].work.pageTitle, description: content[lang].work.pageSubtitle };
}

export default async function WorkPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = content[lang].work;

  return (
    <>
      <PageHero title={t.pageTitle} subtitle={t.pageSubtitle} />
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <Gallery lang={lang} />
        <CaseStudies lang={lang} />
      </section>
    </>
  );
}