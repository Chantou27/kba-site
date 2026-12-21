"use client";

import { useState } from "react";
import Image from "next/image";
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
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <figure key={p.id} className="group overflow-hidden rounded-2xl border border-line bg-card">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={p.image} alt={p.title[lang]} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <figcaption className="p-4">
                <p className="font-bold">{p.title[lang]}</p>
                <p className="text-sm text-muted">{categories[p.category]}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}