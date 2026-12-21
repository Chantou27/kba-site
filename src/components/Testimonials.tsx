import { content } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

// Cette section n'apparaît que s'il y a de vrais avis dans src/lib/content.ts
export default function Testimonials({ lang }: { lang: Locale }) {
  const t = content[lang].testimonials;
  if (t.items.length === 0) return null;

  return (
    <section className="bg-background px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold md:text-5xl">{t.title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">{t.subtitle}</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {t.items.map((item) => (
            <figure key={item.name} className="rounded-2xl border border-line bg-card p-7">
              <blockquote className="leading-relaxed">“{item.text}”</blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="font-bold">{item.name}</span>
                <span className="text-muted"> · {item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}