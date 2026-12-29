import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { posts, formatDate } from "@/lib/blog";
import { PageHero } from "@/components/PageHero";

const texts = {
  fr: { title: "Blog", subtitle: "Conseils et actualités sur le design graphique, l'impression, le branding et la communication visuelle.", read: "Lire l'article", metaTitle: "Blog : conseils design, impression et branding" },
  en: { title: "Blog", subtitle: "Tips and news on graphic design, printing, branding and visual communication.", read: "Read the article", metaTitle: "Blog: design, printing and branding tips" },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: texts[lang].metaTitle,
    description: texts[lang].subtitle,
    alternates: { canonical: `/${lang}/blog`, languages: { fr: "/fr/blog", en: "/en/blog" } },
  };
}

export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = texts[lang];
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHero title={t.title} subtitle={t.subtitle} />
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sorted.map((p) => (
            <article key={p.slug} className="flex flex-col rounded-[2rem] border border-line bg-card p-7">
              <time dateTime={p.date} className="text-xs font-bold uppercase tracking-widest text-magenta">{formatDate(p.date, lang)}</time>
              <h2 className="mt-3 text-xl font-extrabold text-balance">
                <Link href={`/${lang}/blog/${p.slug}`} className="hover:text-magenta">{p[lang].title}</Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p[lang].description}</p>
              <Link href={`/${lang}/blog/${p.slug}`} className="mt-5 text-sm font-semibold text-magenta">{t.read} →</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}