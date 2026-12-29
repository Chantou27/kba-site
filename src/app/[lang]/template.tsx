// Ce fichier est relancé à chaque changement de page : le contenu entre en douceur.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="kba-page">{children}</div>;
}