import type { Locale } from "@/lib/i18n";
import Reveal from "@/components/Reveal";

const texts = {
  fr: {
    eyebrow: "Notre méthode",
    title: "Comment nous travaillons ensemble",
    subtitle: "Cinq étapes simples, de votre idée à la livraison.",
    steps: [
      { t: "Écoute", d: "Vous nous décrivez votre besoin par WhatsApp, par téléphone ou à l'atelier." },
      { t: "Estimation", d: "Nous vous proposons une estimation adaptée à votre projet, sans surprise." },
      { t: "Création", d: "Nous concevons votre visuel ou votre solution, et vous le validez avant de produire." },
      { t: "Production", d: "Impression, fabrication ou développement : nous réalisons votre projet avec soin." },
      { t: "Livraison et suivi", d: "Nous vous remettons le résultat et restons disponibles pour la suite." },
    ],
  },
  en: {
    eyebrow: "Our process",
    title: "How we work together",
    subtitle: "Five simple steps, from your idea to delivery.",
    steps: [
      { t: "Listen", d: "You describe what you need by WhatsApp, phone or at our workshop." },
      { t: "Estimate", d: "We give you an estimate tailored to your project, with no surprises." },
      { t: "Create", d: "We design your visual or solution, and you approve it before production." },
      { t: "Produce", d: "Printing, manufacturing or development: we carry out your project with care." },
      { t: "Delivery and follow-up", d: "We hand over the result and stay available for what comes next." },
    ],
  },
};

export default function Process({ lang }: { lang: Locale }) {
  const t = texts[lang];
  return (
    <section className="bg-card px-4 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-14 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-magenta">{t.eyebrow}</p>
          <h2 className="text-3xl font-extrabold md:text-4xl">{t.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">{t.subtitle}</p>
        </Reveal>
        <div className="relative">
          {/* Ligne qui relie les étapes (ordinateur seulement) */}
          <div className="pointer-events-none absolute left-[10%] right-[10%] top-5 hidden h-0.5 lg:block">
            <div className="kba-draw h-full bg-gradient-to-r from-violet via-magenta to-or" />
          </div>
          <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {t.steps.map((s, i) => (
              <li key={s.t}>
                <Reveal delay={i * 130} className="h-full">
                  <div className="group h-full rounded-3xl border border-line bg-background p-6 transition duration-300 hover:-translate-y-2 hover:border-magenta/60 hover:shadow-2xl hover:shadow-magenta/15">
                    <span
                      className="kba-pulse relative grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#4b2d73] via-[#6e2f6b] to-[#b3237f] text-sm font-bold text-white transition duration-300 group-hover:scale-125 group-hover:rotate-[360deg]"
                      style={{ animationDelay: `${i * 0.4}s` }}
                    >
                      {i + 1}
                    </span>
                    <h3 className="mt-4 font-bold">{s.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}