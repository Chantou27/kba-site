import Image from "next/image";
import { content } from "@/lib/content";
import { caseStudies } from "@/lib/case-studies";
import type { Locale } from "@/lib/i18n";

const texts = {
  fr: { title: "Études de cas", subtitle: "Des entreprises accompagnées, leurs besoins et les solutions apportées.", need: "Le besoin", solution: "Notre solution", results: "Les résultats" },
  en: { title: "Case studies", subtitle: "Businesses we have supported, their needs and the solutions delivered.", need: "The need", solution: "Our solution", results: "The results" },
};

export function CaseStudies({ lang }: { lang: Locale }) {
  if (caseStudies.length === 0) return null;
  const t = texts[lang];
  const categories = content[lang].serviceOptions;

  return (
    <section className="mt-20">
      <h2 className="text-3xl font-extrabold">{t.title}</h2>
      <p className="mt-2 text-muted">{t.subtitle}</p>
      <div className="mt-8 space-y-8">
        {caseStudies.map((c) => (
          <article key={c.slug} id={c.slug} className="grid overflow-hidden rounded-[2rem] border border-line bg-card md:grid-cols-5">
            {c.image && (
              <div className="relative min-h-56 md:col-span-2">
                <Image src={c.image} alt={c.client} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              </div>
            )}
            <div className={`p-7 sm:p-9 ${c.image ? "md:col-span-3" : "md:col-span-5"}`}>
              <p className="text-xs font-bold uppercase tracking-widest text-magenta">{categories[c.category]}</p>
              <h3 className="mt-1 text-2xl font-extrabold">{c.client}</h3>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="text-sm font-bold">{t.need}</dt>
                  <dd className="mt-1 text-muted">{c.need[lang]}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold">{t.solution}</dt>
                  <dd className="mt-1 text-muted">{c.solution[lang]}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold">{t.results}</dt>
                  <dd className="mt-1">
                    <ul className="list-disc space-y-1 pl-5 text-muted">
                      {c.results[lang].map((r) => <li key={r}>{r}</li>)}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}