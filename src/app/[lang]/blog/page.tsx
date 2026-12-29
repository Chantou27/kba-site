import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { posts, formatDate } from "@/lib/blog";
import { PageHero } from "@/components/PageHero";
import BlogGrid, { type BlogCard } from "@/components/BlogGrid";
import { servicePages } from "@/lib/services-pages";
import { serviceImages } from "@/lib/services-data";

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
  const items: BlogCard[] = sorted.map((p) => {
    const idx = servicePages[lang].findIndex((s) => s.slug === p.service);
    return {
      slug: p.slug,
      dateLabel: formatDate(p.date, lang),
      title: p[lang].title,
      description: p[lang].description,
      cover: p.image ?? serviceImages[idx === -1 ? 0 : idx],
            blocks: p[lang].blocks,
      serviceTitle: idx === -1 ? undefined : servicePages[lang][idx].title,
      serviceHref: idx === -1 ? undefined : `/${lang}/services/${servicePages[lang][idx].slug}`,
    };
  });

  return (
    <>
      <PageHero title={t.title} subtitle={t.subtitle} />
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <BlogGrid lang={lang} items={items} />
      </section>
    </>
  );
}