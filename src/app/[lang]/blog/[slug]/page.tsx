import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { posts, formatDate } from "@/lib/blog";
import { servicePages } from "@/lib/services-pages";
import { cta } from "@/lib/labels";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post[lang].title,
    description: post[lang].description,
    alternates: { canonical: `/${lang}/blog/${slug}`, languages: { fr: `/fr/blog/${slug}`, en: `/en/blog/${slug}` } },
    openGraph: { type: "article", title: post[lang].title, description: post[lang].description, publishedTime: post.date },
  };
}

const texts = {
  fr: { back: "← Tous les articles", related: "Notre service lié", ctaTitle: "Un projet en tête ?", ctaText: "Parlez-nous de votre besoin, nous vous répondons avec une proposition adaptée." },
  en: { back: "← All articles", related: "Related service", ctaTitle: "A project in mind?", ctaText: "Tell us about your need and we will reply with a tailored proposal." },
};

export default async function PostPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const c = post[lang];
  const t = texts[lang];
  const service = servicePages[lang].find((s) => s.slug === post.service);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    description: c.description,
    datePublished: post.date,
    inLanguage: lang,
    mainEntityOfPage: `${SITE_URL}/${lang}/blog/${slug}`,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Link href={`/${lang}/blog`} className="text-sm font-semibold text-magenta">{t.back}</Link>
      <time dateTime={post.date} className="mt-6 block text-xs font-bold uppercase tracking-widest text-muted">{formatDate(post.date, lang)}</time>
      <h1 className="mt-2 text-3xl font-extrabold text-balance sm:text-4xl">{c.title}</h1>

      <div className="mt-8 space-y-4 leading-relaxed">
        {c.blocks.map((b, i) => {
          if (b.t === "h2") return <h2 key={i} className="pt-4 text-2xl font-extrabold">{b.text}</h2>;
          if (b.t === "ul") return (
            <ul key={i} className="list-disc space-y-2 pl-6 text-muted">
              {b.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          );
          return <p key={i} className="text-muted">{b.text}</p>;
        })}
      </div>

      <div className="mt-12 rounded-[2rem] bg-gradient-to-br from-[#4b2d73] via-[#6e2f6b] to-[#5e2a3b] p-8 text-center text-white">
        <h2 className="text-xl font-extrabold">{t.ctaTitle}</h2>
        <p className="mx-auto mt-2 max-w-md text-white/85">{t.ctaText}</p>
        <Link href={`/${lang}/devis`} className="mt-5 inline-block rounded-full bg-or px-7 py-3 text-sm font-bold text-black transition hover:scale-105">
          {cta[lang].start}
        </Link>
        {service && (
          <p className="mt-4 text-sm text-white/80">
            {t.related} : <Link href={`/${lang}/services/${service.slug}`} className="font-semibold text-or underline">{service.title}</Link>
          </p>
        )}
      </div>
    </article>
  );
}