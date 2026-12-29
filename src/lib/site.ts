// Adresse publique du site : sert au sitemap, aux liens Google et aux aperçus.
// Quand le vrai nom de domaine existe, changez-le ici (ou dans la variable NEXT_PUBLIC_SITE_URL sur Vercel).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kba-site-roan.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "KBA Designs & Prints";