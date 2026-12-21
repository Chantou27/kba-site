import { content } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export default function Advantages({ lang }: { lang: Locale }) {
  const t = content[lang].advantages;

  return (
    <section className="bg-background px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold md:text-5xl">{t.title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">{t.subtitle}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-line bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-magenta hover:shadow-xl"
            >
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-full border-2 border-magenta text-magenta">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12 5 5 9-10" />
                </svg>
              </span>
              <h3 className="mb-2 text-xl font-bold">{item.title}</h3>
              <p className="leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}