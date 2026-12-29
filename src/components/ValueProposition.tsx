import type { Locale } from "@/lib/i18n";
import Reveal from "@/components/Reveal";

// Une icône simple par carte (dans le même ordre que les "points")
const icons = [
  <path key="a" d="M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0ZM4 20a8 8 0 0 1 16 0" />,
  <path key="b" d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  <path key="c" d="M12 3v18M16.5 7.5C16.5 5.6 14.5 5 12 5S7.5 6 7.5 8s2 2.6 4.5 3 4.5 1.2 4.5 3.2S14.5 18 12 18s-4.5-.7-4.5-2.7" />,
  <path key="d" d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
];

const texts = {
  fr: {
    eyebrow: "Ce qui nous distingue",
    title: "Un seul partenaire, du design à l'impression",
    text: "Vous n'avez plus besoin de courir entre un graphiste, un imprimeur et un développeur. KBA Designs & Prints réunit tout au même endroit, à Yaoundé, pour que votre image reste cohérente sur chaque support.",
    points: [
      { t: "Un seul interlocuteur", d: "Du premier échange à la livraison, vous parlez à la même équipe." },
      { t: "Tout au même endroit", d: "Impression, textile, design, sites web, IA, cybersécurité et visibilité en ligne." },
      { t: "Une estimation sur mesure", d: "Chaque projet est différent : nous chiffrons selon votre besoin, sans formule imposée." },
      { t: "Proche de vous", d: "Services sur place, rendez-vous en ligne, et réponse rapide par WhatsApp." },
    ],
  },
  en: {
    eyebrow: "What sets us apart",
    title: "One partner, from design to print",
    text: "No more running between a designer, a printer and a developer. KBA Designs & Prints brings everything together in one place, in Yaoundé, so your image stays consistent on every support.",
    points: [
      { t: "A single point of contact", d: "From the first conversation to delivery, you speak to the same team." },
      { t: "Everything in one place", d: "Printing, textile, design, websites, AI, cybersecurity and online visibility." },
      { t: "A tailored estimate", d: "Every project is different: we price according to your need, with no fixed formula." },
      { t: "Close to you", d: "On-site services, online appointments and quick replies on WhatsApp." },
    ],
  },
};

export default function ValueProposition({ lang }: { lang: Locale }) {
  const t = texts[lang];
  return (
    <section className="px-4 py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-magenta">{t.eyebrow}</p>
          <h2 className="text-3xl font-extrabold text-balance md:text-4xl">{t.title}</h2>
          <p className="mt-5 leading-relaxed text-muted">{t.text}</p>
        </Reveal>
        <ul className="grid gap-5 sm:grid-cols-2">
          {t.points.map((p, i) => (
            <li key={p.t}>
              <Reveal delay={i * 120} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-2 hover:rotate-[0.6deg] hover:border-magenta/60 hover:shadow-2xl hover:shadow-magenta/15">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-violet/20 to-magenta/20 blur-2xl transition duration-500 group-hover:scale-150" />
                  <span className="kba-float relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#4b2d73] via-[#6e2f6b] to-[#b3237f] text-white shadow-lg" style={{ animationDelay: `${i * 0.5}s` }}>
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[i]}</svg>
                  </span>
                  <h3 className="relative mt-4 font-bold">{p.t}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted">{p.d}</p>
                  <span className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-violet via-magenta to-or transition-all duration-500 group-hover:w-full" />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}