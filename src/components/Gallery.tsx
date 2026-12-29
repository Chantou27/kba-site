"use client";

import { useState } from "react";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import Link from "next/link";
import { content } from "@/lib/content";
import { projects } from "@/lib/projects";
import type { Locale } from "@/lib/i18n";

export function Gallery({ lang }: { lang: Locale }) {
  const t = content[lang].work;
  const categories = content[lang].serviceOptions;
  const [filter, setFilter] = useState<number | null>(null);

  const visible = filter === null ? projects : projects.filter((p) => p.category === filter);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-semibold transition ${
      active ? "border-transparent bg-gradient-to-r from-violet to-magenta text-white" : "border-line bg-card hover:border-magenta"
    }`;

  // Aucune photo pour l'instant : on affiche des emplacements clairement indiqués
  if (projects.length === 0) {
    return (
      <div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 6).map((name) => (
            <div key={name} className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-dashed border-magenta/50 bg-gradient-to-br from-violet/10 to-magenta/10 p-6 text-center">
              <p className="font-bold">{name}</p>
              <p className="mt-1 text-sm text-muted">{t.placeholder}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-extrabold">{t.emptyTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-muted">{t.emptyText}</p>
          <Link href={`/${lang}/devis`} className="mt-6 inline-block rounded-full bg-gradient-to-r from-violet to-magenta px-8 py-3 text-sm font-bold text-white shadow transition hover:scale-105">
            {t.cta}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        <button type="button" onClick={() => setFilter(null)} className={chip(filter === null)}>{t.all}</button>
        {categories.map((name, i) => (
          <button key={name} type="button" onClick={() => setFilter(i)} className={chip(filter === i)}>{name}</button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="py-10 text-center text-muted">{t.noneInCategory}</p>
      ) : (
        <div className="space-y-12">
          {categories.map((name, i) => {
            const items = visible.filter((p) => p.category === i);
            if (items.length === 0) return null;
            return (
              <section key={name}>
                <h2 className="mb-4 text-xl font-extrabold">{name}</h2>
                <ProjectCarousel
                  items={items.map((p) => ({ id: p.id, image: p.image, title: p.title[lang] }))}
                  prevLabel={lang === "fr" ? "Précédent" : "Previous"}
                  nextLabel={lang === "fr" ? "Suivant" : "Next"}
                  closeLabel={lang === "fr" ? "Fermer" : "Close"}
                />
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
