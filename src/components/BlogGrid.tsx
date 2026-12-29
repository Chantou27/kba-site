"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Block } from "@/lib/blog";
import type { Locale } from "@/lib/i18n";
import ArticleBody from "@/components/ArticleBody";
import Reveal from "@/components/Reveal";

export type BlogCard = {
  slug: string;
  dateLabel: string;
  title: string;
  description: string;
  cover: string;
  blocks: Block[];
  serviceTitle?: string;
  serviceHref?: string;
};

const WHATSAPP = "237652262823";
const EXCERPT_WORDS = 8; // nombre de mots affichés sur la carte avant les « … »

const texts = {
  fr: {
    read: "Lire l'article",
    close: "Fermer",
    testimonial: "Donner un témoignage",
    testimonialMsg: "Bonjour KBA Designs & Prints, je souhaite donner mon témoignage : ",
    related: "Notre service lié",
    page: "Ouvrir sur une page",
  },
  en: {
    read: "Read the article",
    close: "Close",
    testimonial: "Share a testimonial",
    testimonialMsg: "Hello KBA Designs & Prints, I would like to share a testimonial: ",
    related: "Related service",
    page: "Open as a page",
  },
};

function excerpt(text: string) {
  const words = text.split(/\s+/);
  if (words.length <= EXCERPT_WORDS) return text;
  // on retire la ponctuation de fin (":" "," ".") avant d'ajouter les « … »
  return words.slice(0, EXCERPT_WORDS).join(" ").replace(/[\s:;,.\-–]+$/, "") + "…";
}

export default function BlogGrid({ lang, items }: { lang: Locale; items: BlogCard[] }) {
  const t = texts[lang];
  const [open, setOpen] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setClosing(true);
    window.setTimeout(() => {
      setOpen(null);
      setClosing(false);
    }, 250);
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = old;
    };
  }, [open, close]);

  const cur = open !== null ? items[open] : null;

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <Reveal key={p.slug} from={i % 2 ? "right" : "left"} delay={(i % 3) * 100} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-card shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-magenta/15">
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#4b2d73] to-[#5e2a3b]">
                <Image src={p.cover} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f0a38]/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet">{p.dateLabel}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-lg font-bold leading-snug text-balance">{p.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{excerpt(p.description)}</p>
                {/* Vrai lien (pour Google) : au clic on ouvre la fenêtre au lieu de changer de page */}
                <a
                  href={`/${lang}/blog/${p.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(i);
                  }}
                  className="btn-press mt-5 inline-flex items-center gap-2 self-start rounded-full bg-gradient-to-r from-violet to-magenta px-5 py-2.5 text-sm font-semibold text-white shadow transition hover:shadow-lg"
                >
                  {t.read}
                  <span className="transition group-hover:translate-x-1" aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {cur && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={cur.title}>
          <div className={`absolute inset-0 bg-[#1f0a38]/70 backdrop-blur-sm ${closing ? "kba-fade-out" : "kba-fade-in"}`} onClick={close} />
          <div className={`relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[2rem] bg-background shadow-2xl sm:rounded-[2rem] ${closing ? "kba-sheet-out" : "kba-sheet-in"}`}>
            <button
              ref={closeRef}
              type="button"
              aria-label={t.close}
              onClick={close}
              className="btn-press absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-lg font-bold text-violet shadow transition hover:scale-110 hover:rotate-90"
            >
              ✕
            </button>

            <div className="overflow-y-auto overscroll-contain">
              <div className="relative h-44 w-full sm:h-56">
                <Image src={cur.cover} alt="" fill sizes="768px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>
              <div className="px-6 pb-8 sm:px-10">
                <time className="text-xs font-bold uppercase tracking-widest text-magenta">{cur.dateLabel}</time>
                <h2 className="mt-2 text-2xl font-bold leading-tight text-balance sm:text-3xl">{cur.title}</h2>
                <div className="mt-5">
                  <ArticleBody blocks={cur.blocks} />
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  {cur.serviceHref && (
                    <span className="text-muted">
                      {t.related} : <Link href={cur.serviceHref} className="font-semibold text-magenta underline">{cur.serviceTitle}</Link>
                    </span>
                  )}
                  <Link href={`/${lang}/blog/${cur.slug}`} className="text-muted underline hover:text-magenta">{t.page}</Link>
                </div>
              </div>
            </div>

            <div className="border-t border-line bg-card p-4 text-center">
              <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t.testimonialMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine btn-press inline-block rounded-full bg-or px-8 py-3 text-sm font-bold text-black shadow transition hover:scale-105"
              >
                {t.testimonial}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}