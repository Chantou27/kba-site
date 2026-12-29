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

export const projects: Project[] = [
  // 0 : Impression & supports
  { id: "Artboard-4", category: 0, title: { fr: "Flyers", en: "Flyers" }, image: "/realisations/Artboard-4.png" },
  { id: "Artboard-3", category: 0, title: { fr: "Flyers", en: "Flyers" }, image: "/realisations/Artboard-3.png" },
  { id: "Artboard-7", category: 0, title: { fr: "Packaging de marque", en: "Branded packaging" }, image: "/realisations/Artboard-7.png" },
  { id: "Artboard-9", category: 0, title: { fr: "Cartes de visite", en: "Business cards" }, image: "/realisations/Artboard-9.png" },
  { id: "Artboard-5", category: 0, title: { fr: "Roll-up", en: "Roll-up banners" }, image: "/realisations/Artboard-5.png" },

  // 1 : Textile & objets
  { id: "Polo1", category: 1, title: { fr: "Polos personnalisés pour un deuil", en: "Custom polo shirts for a funeral" }, image: "/realisations/polo1.jpeg" },
  { id: "polo2", category: 1, title: { fr: "Polos personnalisés pour un deuil", en: "Custom polo shirts for a funeral" }, image: "/realisations/polo2.jpeg" },
  { id: "ch1", category: 1, title: { fr: "Chasubles personnalisées", en: "Custom branded vests" }, image: "/realisations/ch1.jpeg" },
  { id: "Artboard-6", category: 1, title: { fr: "T-shirts personnalisés", en: "Custom T-shirts" }, image: "/realisations/Artboard-6.png" },
  { id: "Artboard-8", category: 1, title: { fr: "Packaging personnalisé", en: "Custom packaging" }, image: "/realisations/Artboard-8.png" },

  // 2 : Design & branding
  { id: "Artboard-2", category: 2, title: { fr: "Création de logo", en: "Logo design" }, image: "/realisations/Artboard-2.png" },
  { id: "Artboard-10", category: 2, title: { fr: "Mise en page de magazine", en: "Magazine layout" }, image: "/realisations/Artboard-10.png" },
];