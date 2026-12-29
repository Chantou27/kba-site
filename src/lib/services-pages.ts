// Contenu des 7 pages de services (une page par service, utile pour Google).
// "category" = numéro de la catégorie dans projects.ts (0 à 6).

export type ServicePage = {
  slug: string;
  category: number;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  offers: { t: string; d: string }[];
  forWho: string[];
};

export const servicePages: Record<"fr" | "en", ServicePage[]> = {
  fr: [
    {
      slug: "impression", category: 0, title: "Impression & supports",
      metaTitle: "Impression à Yaoundé : cartes de visite, flyers, affiches, bâches",
      metaDescription: "KBA Designs & Prints imprime vos cartes de visite, flyers, affiches, bâches, roll-up et supports publicitaires à Yaoundé. Estimation adaptée à votre projet.",
      intro: "Des travaux d'impression courants aux supports publicitaires personnalisés, tout est produit au même endroit. Vous nous décrivez votre besoin, nous vous proposons le format, le papier et la finition adaptés.",
      offers: [
        { t: "Impression, photocopie et scan", d: "Documents, dossiers, plans et copies, en noir et blanc ou en couleur." },
        { t: "Cartes de visite et papeterie", d: "Cartes de visite, en-têtes, chemises et supports de bureau à votre image." },
        { t: "Flyers, affiches et brochures", d: "Des supports de communication pour vos événements et vos campagnes." },
        { t: "Bâches, roll-up et X-banners", d: "Des supports grand format pour vos stands, vitrines et événements." },
        { t: "Badges et supports sur mesure", d: "Badges, étiquettes et supports publicitaires adaptés à votre besoin." },
      ],
      forWho: ["Entreprises et commerces", "Associations et événements", "Particuliers et étudiants"],
    },
    {
      slug: "textile", category: 1, title: "Textile & objets personnalisés",
      metaTitle: "T-shirts, casquettes et objets personnalisés à Yaoundé",
      metaDescription: "Personnalisation de t-shirts, polos, casquettes, mugs et objets promotionnels à Yaoundé avec KBA Designs & Prints. Pour entreprises, équipes et événements.",
      intro: "Habillez votre équipe et vos événements aux couleurs de votre marque. Nous personnalisons des vêtements et des objets pour que votre image soit visible partout.",
      offers: [
        { t: "T-shirts, polos et casquettes", d: "Vêtements personnalisés avec votre logo ou votre message." },
        { t: "Tenues d'équipe et uniformes", d: "Des tenues homogènes pour vos équipes et vos événements." },
        { t: "Mugs et objets promotionnels", d: "Des objets utiles que vos clients garderont et verront souvent." },
        { t: "Cadeaux d'entreprise", d: "Des cadeaux personnalisés pour vos partenaires et vos collaborateurs." },
      ],
      forWho: ["Entreprises et équipes", "Événements et campagnes", "Associations, écoles et groupes"],
    },
    {
      slug: "design", category: 2, title: "Design & branding",
      metaTitle: "Création de logo et identité visuelle à Yaoundé",
      metaDescription: "Création de logo, charte graphique et supports de communication à Yaoundé. KBA Designs & Prints construit une identité visuelle forte et cohérente pour votre marque.",
      intro: "Une marque reconnaissable commence par une identité visuelle claire. Nous concevons votre logo, vos couleurs et vos supports pour que votre entreprise soit cohérente partout.",
      offers: [
        { t: "Création de logo", d: "Un logo pensé pour votre activité, utilisable sur tous vos supports." },
        { t: "Charte graphique", d: "Couleurs, typographies et règles d'utilisation de votre identité." },
        { t: "Supports de communication", d: "Cartes, affiches, flyers et visuels pour les réseaux sociaux." },
        { t: "Packaging et étiquettes", d: "Des emballages et étiquettes qui valorisent vos produits." },
      ],
      forWho: ["Nouvelles entreprises", "Marques qui veulent se renouveler", "Produits à lancer"],
    },
    {
      slug: "web", category: 3, title: "Sites web & applications",
      metaTitle: "Création de site web et d'application à Yaoundé",
      metaDescription: "Création de sites vitrines, e-commerce et applications web ou mobiles à Yaoundé. Des sites rapides, adaptés au téléphone et pensés pour être trouvés sur Google.",
      intro: "Votre site est votre vitrine permanente. Nous créons des sites et des applications modernes, rapides et adaptés au téléphone, avec une structure pensée pour Google.",
      offers: [
        { t: "Sites vitrines et e-commerce", d: "Présentez votre activité ou vendez en ligne." },
        { t: "Applications web et mobiles", d: "Des outils sur mesure pour votre activité." },
        { t: "Refonte d'un site existant", d: "Moderniser un site lent, ancien ou difficile à utiliser." },
        { t: "Maintenance et évolution", d: "Corrections, mises à jour et nouvelles fonctionnalités." },
      ],
      forWho: ["Entreprises sans site", "Commerces qui veulent vendre en ligne", "Structures qui veulent un outil sur mesure"],
    },
    {
      slug: "ia", category: 4, title: "IA & automatisation",
      metaTitle: "Intelligence artificielle et automatisation pour entreprises",
      metaDescription: "Chatbots, assistants et automatisation des tâches répétitives pour les entreprises. KBA Designs & Prints vous aide à gagner du temps avec l'IA.",
      intro: "Gagnez du temps en automatisant les tâches répétitives de votre activité. Nous identifions ce qui peut l'être et mettons en place des outils simples à utiliser.",
      offers: [
        { t: "Assistants et chatbots", d: "Répondre automatiquement aux questions fréquentes de vos clients." },
        { t: "Automatisation de processus", d: "Relier vos outils pour éviter les saisies répétées." },
        { t: "Traitement et analyse de données", d: "Transformer vos données en informations utiles." },
        { t: "Accompagnement", d: "Une prise en main claire pour que vos équipes utilisent les outils." },
      ],
      forWho: ["Entreprises qui perdent du temps en tâches répétitives", "Équipes qui gèrent beaucoup de demandes clients", "Structures qui veulent mieux exploiter leurs données"],
    },
    {
      slug: "cybersecurite", category: 5, title: "Cybersécurité",
      metaTitle: "Cybersécurité pour entreprises : audit et protection",
      metaDescription: "Audit de sécurité, protection des comptes et sensibilisation des équipes. KBA Designs & Prints protège les données et les outils numériques de votre entreprise.",
      intro: "Vos comptes, vos données et vos outils numériques sont précieux. Nous vous aidons à repérer les points faibles et à mettre en place des protections adaptées.",
      offers: [
        { t: "Audit de sécurité", d: "Un état des lieux de la sécurité de vos outils et de vos accès." },
        { t: "Protection des comptes et des accès", d: "Mots de passe, double authentification et gestion des droits." },
        { t: "Sensibilisation des équipes", d: "Les bons réflexes face au piratage et à l'hameçonnage." },
        { t: "Sauvegardes et bonnes pratiques", d: "Ne pas perdre vos données importantes." },
      ],
      forWho: ["Entreprises qui utilisent des outils numériques au quotidien", "Structures qui gèrent des données clients", "Équipes qui veulent de bons réflexes"],
    },
    {
      slug: "seo", category: 6, title: "SEO & publicité en ligne",
      metaTitle: "SEO, Social Media Ads et visibilité sur Google à Yaoundé",
      metaDescription: "Référencement naturel (SEO), publicités sur les réseaux sociaux et fiche Google : KBA Designs & Prints augmente la visibilité de votre entreprise à Yaoundé.",
      intro: "Être visible sur Google et sur les réseaux sociaux auprès des bonnes personnes demande de la méthode. Nous travaillons votre présence en ligne pour attirer des clients qualifiés.",
      offers: [
        { t: "Référencement naturel (SEO)", d: "Améliorer la place de votre site dans les résultats de Google." },
        { t: "Campagnes Social Media Ads", d: "Des publicités ciblées sur les réseaux sociaux." },
        { t: "Gestion des réseaux sociaux", d: "Des publications régulières et cohérentes avec votre marque." },
        { t: "Fiche Google et visibilité locale", d: "Être trouvé facilement par les clients proches de vous." },
      ],
      forWho: ["Commerces locaux", "Entreprises qui veulent plus de demandes", "Marques qui veulent être plus visibles"],
    },
  ],
  en: [
    {
      slug: "impression", category: 0, title: "Printing & supports",
      metaTitle: "Printing in Yaoundé: business cards, flyers, posters, banners",
      metaDescription: "KBA Designs & Prints prints business cards, flyers, posters, banners, roll-ups and advertising supports in Yaoundé. Estimate tailored to your project.",
      intro: "From everyday printing to customised advertising supports, everything is produced in one place. Tell us what you need and we will suggest the right format, paper and finish.",
      offers: [
        { t: "Printing, copying and scanning", d: "Documents, files, plans and copies, in black and white or colour." },
        { t: "Business cards and stationery", d: "Business cards, letterheads, folders and office supplies in your image." },
        { t: "Flyers, posters and brochures", d: "Communication materials for your events and campaigns." },
        { t: "Banners, roll-ups and X-banners", d: "Large-format supports for your stands, shop windows and events." },
        { t: "Badges and custom supports", d: "Badges, labels and advertising supports adapted to your need." },
      ],
      forWho: ["Companies and shops", "Associations and events", "Individuals and students"],
    },
    {
      slug: "textile", category: 1, title: "Textile & custom items",
      metaTitle: "Custom T-shirts, caps and items in Yaoundé",
      metaDescription: "Personalisation of T-shirts, polos, caps, mugs and promotional items in Yaoundé with KBA Designs & Prints. For companies, teams and events.",
      intro: "Dress your team and your events in your brand colours. We personalise clothing and items so your image is visible everywhere.",
      offers: [
        { t: "T-shirts, polos and caps", d: "Clothing personalised with your logo or message." },
        { t: "Team outfits and uniforms", d: "Consistent outfits for your teams and events." },
        { t: "Mugs and promotional items", d: "Useful items your customers will keep and see often." },
        { t: "Corporate gifts", d: "Personalised gifts for your partners and staff." },
      ],
      forWho: ["Companies and teams", "Events and campaigns", "Associations, schools and groups"],
    },
    {
      slug: "design", category: 2, title: "Design & branding",
      metaTitle: "Logo design and visual identity in Yaoundé",
      metaDescription: "Logo creation, brand guidelines and communication materials in Yaoundé. KBA Designs & Prints builds a strong, consistent visual identity for your brand.",
      intro: "A recognisable brand starts with a clear visual identity. We design your logo, your colours and your materials so your business looks consistent everywhere.",
      offers: [
        { t: "Logo creation", d: "A logo designed for your activity, usable on all your supports." },
        { t: "Brand guidelines", d: "Colours, typefaces and rules for using your identity." },
        { t: "Communication materials", d: "Cards, posters, flyers and social media visuals." },
        { t: "Packaging and labels", d: "Packaging and labels that showcase your products." },
      ],
      forWho: ["New businesses", "Brands that want a fresh look", "Products about to launch"],
    },
    {
      slug: "web", category: 3, title: "Websites & applications",
      metaTitle: "Website and app development in Yaoundé",
      metaDescription: "Showcase sites, e-commerce and web or mobile applications in Yaoundé. Fast, mobile-friendly sites designed to be found on Google.",
      intro: "Your website is your permanent shop window. We build modern, fast, mobile-friendly sites and applications with a structure designed for Google.",
      offers: [
        { t: "Showcase and e-commerce sites", d: "Present your business or sell online." },
        { t: "Web and mobile applications", d: "Tailor-made tools for your business." },
        { t: "Redesign of an existing site", d: "Modernise a slow, outdated or hard-to-use site." },
        { t: "Maintenance and updates", d: "Fixes, updates and new features." },
      ],
      forWho: ["Businesses without a site", "Shops that want to sell online", "Organisations that need a custom tool"],
    },
    {
      slug: "ia", category: 4, title: "AI & automation",
      metaTitle: "Artificial intelligence and automation for businesses",
      metaDescription: "Chatbots, assistants and automation of repetitive tasks for businesses. KBA Designs & Prints helps you save time with AI.",
      intro: "Save time by automating the repetitive tasks of your business. We identify what can be automated and set up tools that are simple to use.",
      offers: [
        { t: "Assistants and chatbots", d: "Automatically answer your customers' frequent questions." },
        { t: "Process automation", d: "Connect your tools to avoid repeated data entry." },
        { t: "Data processing and analysis", d: "Turn your data into useful information." },
        { t: "Support", d: "Clear onboarding so your teams actually use the tools." },
      ],
      forWho: ["Businesses losing time on repetitive tasks", "Teams handling many customer requests", "Organisations that want to use their data better"],
    },
    {
      slug: "cybersecurite", category: 5, title: "Cybersecurity",
      metaTitle: "Cybersecurity for businesses: audit and protection",
      metaDescription: "Security audit, account protection and team awareness. KBA Designs & Prints protects your business data and digital tools.",
      intro: "Your accounts, data and digital tools are valuable. We help you spot weak points and put suitable protections in place.",
      offers: [
        { t: "Security audit", d: "An overview of the security of your tools and access." },
        { t: "Account and access protection", d: "Passwords, two-factor authentication and rights management." },
        { t: "Team awareness", d: "The right reflexes against hacking and phishing." },
        { t: "Backups and good practices", d: "Do not lose your important data." },
      ],
      forWho: ["Businesses using digital tools every day", "Organisations handling customer data", "Teams that want good habits"],
    },
    {
      slug: "seo", category: 6, title: "SEO & online advertising",
      metaTitle: "SEO, Social Media Ads and Google visibility in Yaoundé",
      metaDescription: "Search engine optimisation, social media advertising and Google listing: KBA Designs & Prints increases your business visibility in Yaoundé.",
      intro: "Being visible on Google and social media to the right people takes method. We work on your online presence to attract qualified customers.",
      offers: [
        { t: "Search engine optimisation (SEO)", d: "Improve your site's position in Google results." },
        { t: "Social Media Ads campaigns", d: "Targeted advertising on social networks." },
        { t: "Social media management", d: "Regular posts consistent with your brand." },
        { t: "Google listing and local visibility", d: "Be easy to find for customers near you." },
      ],
      forWho: ["Local shops", "Businesses that want more enquiries", "Brands that want more visibility"],
    },
  ],
};