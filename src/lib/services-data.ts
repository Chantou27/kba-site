export type ServiceDetail = {
  slug: string;
  image: string;
  title: string;
  text: string;
  points: string[];
};

export const serviceDetailImages = [
  "/images/impression.jpg",
  "/images/textile.jpg",
  "/images/design.jpg",
  "/images/web.jpg",
  "/images/ia.png",
  "/images/cybersecurite.jpg",
  "/images/seo.png",
];

export const serviceImages = [
  "/images/impression.png",
  "/images/t-shirt.png",
  "/images/graphique.png",
  "/images/web.png",
  "/images/ais.png",
  "/images/cyber.jpg",
  "/images/so.png",
];

export const servicesDetail: Record<"fr" | "en", ServiceDetail[]> = {
  fr: [
    { slug: "impression", image: serviceImages[0], title: "Impression & supports",
      text: "Des travaux d'impression courants aux supports publicitaires personnalisés.",
      points: ["Impression, photocopie et scan", "Bâches, roll-up et X-banners", "Cartes de visite, flyers, affiches", "Supports publicitaires sur mesure"] },
    { slug: "textile", image: serviceImages[1], title: "Textile & objets personnalisés",
      text: "Habillez votre équipe et vos événements aux couleurs de votre marque.",
      points: ["T-shirts, polos et casquettes", "Tenues d'équipe et uniformes", "Mugs et objets promotionnels", "Cadeaux d'entreprise personnalisés"] },
    { slug: "design", image: serviceImages[2], title: "Design & branding",
      text: "Une identité visuelle forte et cohérente, du logo aux supports.",
      points: ["Création de logo", "Charte graphique", "Design de supports de communication", "Packaging et étiquettes"] },
    { slug: "web", image: serviceImages[3], title: "Sites web & applications",
      text: "Des sites et applications modernes, rapides et adaptés au mobile.",
      points: ["Sites vitrines et e-commerce", "Applications web et mobiles", "Refonte de site existant", "Maintenance et évolution"] },
    { slug: "ia", image: serviceImages[4], title: "IA & automatisation",
      text: "Gagnez du temps en automatisant les tâches répétitives de votre activité.",
      points: ["Assistants et chatbots", "Automatisation de processus", "Traitement et analyse de données", "Accompagnement à l'adoption"] },
    { slug: "cybersecurite", image: serviceImages[5], title: "Cybersécurité",
      text: "Protégez vos données, vos comptes et vos outils numériques.",
      points: ["Audit de sécurité", "Protection des comptes et des accès", "Sensibilisation des équipes", "Sauvegardes et bonnes pratiques"] },
    { slug: "seo", image: serviceImages[6], title: "SEO & publicité en ligne",
      text: "Soyez visible sur Google et les réseaux sociaux auprès des bonnes personnes.",
      points: ["Référencement naturel (SEO)", "Campagnes Social Media Ads", "Gestion des réseaux sociaux", "Fiche Google et visibilité locale"] },
  ],
  en: [
    { slug: "impression", image: serviceImages[0], title: "Printing & supports",
      text: "From everyday printing to customised advertising materials.",
      points: ["Printing, copying and scanning", "Banners, roll-ups and X-banners", "Business cards, flyers, posters", "Custom advertising supports"] },
    { slug: "textile", image: serviceImages[1], title: "Textile & custom items",
      text: "Dress your team and events in your brand colours.",
      points: ["T-shirts, polos and caps", "Team outfits and uniforms", "Mugs and promotional items", "Personalised corporate gifts"] },
    { slug: "design", image: serviceImages[2], title: "Design & branding",
      text: "A strong, consistent visual identity, from logo to supports.",
      points: ["Logo creation", "Brand guidelines", "Communication material design", "Packaging and labels"] },
    { slug: "web", image: serviceImages[3], title: "Websites & applications",
      text: "Modern, fast, mobile-friendly websites and applications.",
      points: ["Showcase and e-commerce sites", "Web and mobile applications", "Redesign of an existing site", "Maintenance and updates"] },
    { slug: "ia", image: serviceImages[4], title: "AI & automation",
      text: "Save time by automating the repetitive tasks of your business.",
      points: ["Assistants and chatbots", "Process automation", "Data processing and analysis", "Support for adoption"] },
    { slug: "cybersecurite", image: serviceImages[5], title: "Cybersecurity",
      text: "Protect your data, your accounts and your digital tools.",
      points: ["Security audit", "Account and access protection", "Team awareness", "Backups and good practices"] },
    { slug: "seo", image: serviceImages[6], title: "SEO & online advertising",
      text: "Be visible on Google and social media to the right people.",
      points: ["Search engine optimisation (SEO)", "Social Media Ads campaigns", "Social media management", "Google listing and local visibility"] },
  ],
};