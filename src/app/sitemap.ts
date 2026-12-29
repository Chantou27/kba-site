import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { servicePages } from "@/lib/services-pages";
import { posts } from "@/lib/blog";

const locales = ["fr", "en"] as const;
const pages = ["", "/services", "/realisations", "/a-propos", "/contact", "/devis", "/blog"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pages,
    ...servicePages.fr.map((s) => `/services/${s.slug}`),
    ...posts.map((p) => `/blog/${p.slug}`),
  ];
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      alternates: { languages: { fr: `${SITE_URL}/fr${path}`, en: `${SITE_URL}/en${path}` } },
    }))
  );
}