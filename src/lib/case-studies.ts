// Études de cas affichées sur la page Portfolio.
// Tant que cette liste est vide, la section n'apparaît pas sur le site.
//
// Pour ajouter une étude de cas, copiez le modèle ci-dessous dans la liste, puis remplacez
// UNIQUEMENT par des informations réelles (client, besoin, ce qui a été fait, résultats).
// N'écrivez jamais un résultat que vous ne pouvez pas prouver.
// L'accord du client est nécessaire pour citer son nom et publier son projet.
//
// category = numéro du service (0 impression, 1 textile, 2 design, 3 web, 4 IA, 5 cybersécurité, 6 SEO)
// image = photo dans public/realisations/ (facultatif)
//
// {
//   slug: "nom-du-client",
//   client: "Nom de l'entreprise",
//   category: 2,
//   image: "/realisations/nom-du-client.jpg",
//   need:     { fr: "Ce que le client voulait.",        en: "What the client wanted." },
//   solution: { fr: "Ce que nous avons réalisé.",       en: "What we delivered." },
//   results:  { fr: ["Résultat 1", "Résultat 2"],       en: ["Result 1", "Result 2"] },
// },

export type CaseStudy = {
  slug: string;
  client: string;
  category: number;
  image?: string;
  need: { fr: string; en: string };
  solution: { fr: string; en: string };
  results: { fr: string[]; en: string[] };
};

export const caseStudies: CaseStudy[] = [];