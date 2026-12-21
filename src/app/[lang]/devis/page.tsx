import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { content } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { QuoteForm } from "@/components/QuoteForm";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: content[lang].quote.pageTitle, description: content[lang].quote.pageSubtitle };
}

export default async function QuotePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = content[lang].quote;

  return (
    <>
      <PageHero title={t.pageTitle} subtitle={t.pageSubtitle} />
      <section className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <QuoteForm lang={lang} />
      </section>
    </>
  );
}