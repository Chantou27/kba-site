import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import Reveal from "@/components/Reveal";

const WHATSAPP = "237652262823";

const texts = {
  fr: {
    eyebrow: "Packs mensuels",
    title: "Des flyers chaque semaine, à tarif mensuel fixe",
    subtitle: "Choisissez le rythme qui vous convient. Un pack, un prix, aucune mauvaise surprise.",
    perWeek: "par semaine",
    perMonth: "/ mois",
    order: "Choisir ce pack",
    alt: "Affiche des packs mensuels KBA Designs & Prints",
    msg: (n: number) => `Bonjour KBA Designs & Prints, je souhaite le pack ${n} flyers par semaine.`,
  },
  en: {
    eyebrow: "Monthly packages",
    title: "Flyers every week, at a fixed monthly price",
    subtitle: "Pick the pace that suits you. One package, one price, no surprises.",
    perWeek: "per week",
    perMonth: "/ month",
    order: "Choose this package",
    alt: "KBA Designs & Prints monthly packages poster",
    msg: (n: number) => `Hello KBA Designs & Prints, I would like the ${n} flyers per week package.`,
  },
};

// Les 4 packs de l'affiche (couleurs reprises de l'affiche)
const packs = [
  { n: 2, price: "30.000", style: "from-[#0f3a5c] to-[#15506e] text-white", accent: "text-cyan-200" },
  { n: 3, price: "50.000", style: "from-[#f7eab0] to-[#f2dc88] text-[#2a1a05]", accent: "text-[#8c1d2f]" },
  { n: 5, price: "75.000", style: "from-[#d9560f] to-[#ea7a1c] text-white", accent: "text-[#ffe3b8]" },
  { n: 6, price: "100.000", style: "from-[#0c2744] to-[#12385a] text-white", accent: "text-sky-300" },
];

export default function PacksMensuels({ lang, compact = false }: { lang: Locale; compact?: boolean }) {
  const t = texts[lang];
  return (
    <section className={`relative overflow-hidden ${compact ? "rounded-[2rem] border border-line bg-card" : "bg-card"} px-4 py-16 md:py-24`}>
      <div className="kba-blob pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-magenta/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-magenta">{t.eyebrow}</p>
          <h2 className="text-3xl font-extrabold text-balance md:text-4xl">{t.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">{t.subtitle}</p>
        </Reveal>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,420px)_1fr]">
          <Reveal from="zoom" className="mx-auto w-full max-w-sm lg:max-w-none">
            <div className="kba-float rounded-[2rem] bg-gradient-to-br from-violet via-magenta to-or p-1.5 shadow-2xl shadow-magenta/25 transition duration-500 hover:rotate-1 hover:scale-[1.02]">
              <Image src={`/images/packs-${lang}.jpeg`} alt={t.alt} width={1080} height={1350} sizes="(min-width: 1024px) 420px, 90vw" className="h-auto w-full rounded-[1.7rem]" />
            </div>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2">
            {packs.map((p, i) => (
              <li key={p.n}>
                <Reveal from={i % 2 ? "right" : "left"} delay={i * 110} className="h-full">
                  <div className={`group relative h-full overflow-hidden rounded-3xl bg-gradient-to-br ${p.style} p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl`}>
                    <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/15 transition duration-500 group-hover:scale-150" />
                    <p className={`text-4xl font-extrabold ${p.accent}`}>{p.n}</p>
                    <p className="text-sm font-semibold uppercase tracking-wider opacity-90">Flyers {t.perWeek}</p>
                    <p className="mt-4 text-2xl font-extrabold">
                      {p.price} FCFA <span className="text-sm font-semibold opacity-80">{t.perMonth}</span>
                    </p>
                    <a
                      href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t.msg(p.n))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press mt-5 inline-block rounded-full bg-white/90 px-5 py-2 text-sm font-bold text-[#3b1566] transition hover:bg-white hover:shadow-lg"
                    >
                      {t.order} →
                    </a>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}