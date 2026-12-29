import { content } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import Reveal from "@/components/Reveal";

// Une icône par avantage (même ordre que la liste "items" dans content.ts)
const icons = [
  <path key="0" d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  <path key="1" d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-1.2-1-1.5-1-2.6 0-.9.7-1.5 1.6-1.5H17a4 4 0 0 0 4-4c0-4.4-4-8.2-9-8.2ZM7.5 12h.01M9.5 8h.01M14.5 8h.01" />,
  <path key="2" d="M4 8l8-5 8 5v8l-8 5-8-5ZM4 8l8 5 8-5M12 13v8" />,
  <path key="3" d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3M7 7h10v10H7z" />,
  <path key="4" d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7Z" />,
  <path key="5" d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6" />,
];

export default function Advantages({ lang }: { lang: Locale }) {
  const t = content[lang].advantages;

  return (
    <section className="relative overflow-hidden bg-background px-4 py-20 md:py-28">
      {/* Grandes taches de couleur douces en arrière-plan */}
      <div className="kba-blob pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-violet/10 blur-3xl" />
      <div className="kba-blob pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-magenta/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mb-14 text-center">
          <h2 className="text-3xl font-extrabold text-balance md:text-5xl">{t.title}</h2>
          <span className="mx-auto mt-4 block h-1 w-20 rounded-full bg-gradient-to-r from-violet via-magenta to-or" />
          <p className="mx-auto mt-5 max-w-2xl text-muted">{t.subtitle}</p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, i) => (
            <Reveal key={item.title} from={i % 2 ? "right" : "left"} delay={(i % 3) * 120 + Math.floor(i / 3) * 100} className="h-full">
              <article className="btn-press group relative h-full overflow-hidden rounded-3xl border border-line bg-card p-7 transition duration-300 hover:-translate-y-2 hover:border-magenta/60 hover:shadow-2xl hover:shadow-magenta/15">
                <span className="pointer-events-none absolute -right-3 -top-4 select-none text-8xl font-extrabold text-magenta/5 transition duration-500 group-hover:scale-125 group-hover:text-magenta/10">
                  {i + 1}
                </span>
                <span
                  className="kba-float relative mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#4b2d73] via-[#6e2f6b] to-[#b3237f] text-white shadow-lg transition duration-300 group-hover:rotate-6 group-hover:scale-110"
                  style={{ animationDelay: `${i * 0.4}s` }}
                >
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {icons[i % icons.length]}
                  </svg>
                </span>
                <h3 className="relative mb-2 text-xl font-bold">{item.title}</h3>
                <p className="relative leading-relaxed text-muted">{item.text}</p>
                <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-violet via-magenta to-or transition-all duration-500 group-hover:w-full" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}