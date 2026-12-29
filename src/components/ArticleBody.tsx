import type { Block } from "@/lib/blog";

// Mise en forme du texte d'un article (utilisée dans la fenêtre et sur la page de l'article)
export default function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4 text-[15px] leading-relaxed sm:text-base">
      {blocks.map((b, i) => {
        if (b.t === "h2")
          return (
            <h2 key={i} className="flex items-center gap-3 pt-5 text-lg font-semibold tracking-tight text-violet sm:text-xl">
              <span className="h-5 w-1 shrink-0 rounded-full bg-gradient-to-b from-magenta to-or" aria-hidden="true" />
              {b.text}
            </h2>
          );
        if (b.t === "ul")
          return (
            <ul key={i} className="space-y-2.5 text-muted">
              {b.items.map((it) => (
                <li key={it} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-magenta" aria-hidden="true" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          );
        return (
          <p key={i} className="text-muted">
            {b.text}
          </p>
        );
      })}
    </div>
  );
}