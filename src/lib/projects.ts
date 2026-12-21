// Réalisations affichées sur la page "Réalisations".
// Pour ajouter une photo :
//   1. copiez l'image dans le dossier  public/realisations/
//   2. ajoutez une ligne ci-dessous (category = numéro de la famille de services, de 0 à 6)
//
// 0 Impression & supports   1 Textile & objets   2 Design & branding   3 Sites web & applications
// 4 Automatisation IA        5 Cybersécurité      6 SEO & publicité
//
// Exemple :
// { id: "tshirts-1", category: 1, title: { fr: "T-shirts personnalisés", en: "Custom T-shirts" }, image: "/realisations/tshirts-1.jpg" },

export type Project = {
  id: string;
  category: number;
  title: { fr: string; en: string };
  image: string;
};

export const projects: Project[] = [];