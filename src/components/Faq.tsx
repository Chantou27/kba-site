import { content } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

const EXTRA_FAQ = {
  fr: [
    {
      q: "Quels sont vos délais d'impression et de livraison à Yaoundé ?",
      a: "Les impressions standards (cartes de visite, flyers, photocopies) sont souvent prêtes sous 24 à 48h. Les commandes textiles ou grand format varient selon la quantité et la finition.",
    },
    {
      q: "Quels formats de fichiers acceptez-vous ?",
      a: "Nous recommandons le PDF haute définition en CMJN (avec fonds perdus de 3 mm), ainsi que AI, EPS, SVG ou PNG haute résolution. Si vous n'avez pas de maquette, notre studio peut la créer.",
    },
    {
      q: "Comment se passe le paiement et l'acompte ?",
      a: "Un acompte est généralement demandé au lancement de la production ou du développement, avec validation d'un bon à tirer (BAT) avant impression.",
    },
    {
      q: "Peut-on passer commande à distance depuis une autre ville ?",
      a: "Oui, vous pouvez valider votre maquette en ligne et organiser l'expédition ou le retrait selon votre localisation.",
    },
  ],
  en: [
    {
      q: "What are your printing and delivery turnaround times in Yaoundé?",
      a: "Standard prints (business cards, flyers, copies) are often ready within 24–48 hours. Custom apparel or large format depends on volume and finishing.",
    },
    {
      q: "Which file formats do you accept?",
      a: "Print-ready CMYK PDFs (with 3 mm bleed), AI, EPS, SVG, or high-res PNG work best. Our design team can also build your artwork from scratch.",
    },
    {
      q: "How do deposits and approvals work?",
      a: "A deposit starts production, and we confirm a proof (BAT) before final printing.",
    },
    {
      q: "Can I order remotely outside Yaoundé?",
      a: "Yes, proofs can be approved remotely and delivery/pickup can be coordinated.",
    },
  ],
} as const;

export default function Faq({ lang }: { lang: Locale }) {
  const t = content[lang].faq;
  const extras = EXTRA_FAQ[lang];

  // Évite les doublons si une question existe déjà dans content[lang].faq
  const existingQuestions = new Set(t.items.map((item) => item.q.toLowerCase()));
  const items = [
    ...t.items,
    ...extras.filter((item) => !existingQuestions.has(item.q.toLowerCase())),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section id="faq" className="bg-card px-4 py-20 md:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold md:text-5xl">{t.title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">{t.subtitle}</p>
        </div>

        <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-background">
          {items.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet to-magenta text-xl leading-none text-white transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-6 pb-6 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}