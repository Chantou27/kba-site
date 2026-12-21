"use client";

"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";

type Partner = {
  name: string;
  logo: string;
  darkFrame?: boolean;
};

const PARTNERS: Partner[] = [
  {
    name: "Afrobrains Cameroon",
    logo: "/images/cropped-png_file_whiteoverlay-e1627565775659-2.webp",
  },
  {
    name: "BJ",
    logo: "/images/WhatsApp Image 2022-08-16 at 16.50.02.jpeg",
  },
  {
    name: "WINLPG — Women in LPG Cameroon Chapter",
    logo: "/images/WINLPG 1.png",
  },
  {
    name: "RCCG Cameroon",
    logo: "/images/RCCG CAMEROON.png",
    darkFrame: true,
  },
  {
    name: "AU-IAPSC",
    logo: "/images/AU-IAPSC LOGO.png",
  },
  {
    name: "First Ladies",
    logo: "/images/PNG LOGO.png",
    darkFrame: true,
  },
  {
    name: "Senorav Financial SA",
    logo: "/images/Artboard 1.png",
  },
  {
    name: "The Floral Lounge By png",
    logo: "/images/logop.png",
  },
];

export function Partners({ lang }: { lang: Locale }) {
  const isFr = lang === "fr";
  const [activeIndex, setActiveIndex] = useState(0);

  const current = PARTNERS[activeIndex];
  const total = PARTNERS.length;

  function prev() {
    setActiveIndex((i) => (i - 1 + total) % total);
  }

  function next() {
    setActiveIndex((i) => (i + 1) % total);
  }

  return (
    <section
      id="partenaires"
      className="border-t border-line bg-[#ececec] py-16 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
          {isFr
            ? "Organisations avec lesquelles nous avons collaboré"
            : "Organizations we have collaborated with"}
        </h2>

        <div className="relative mx-auto mt-10 max-w-xl">
          <div
            className={`flex h-52 items-center justify-center rounded-xl border border-black/10 p-6 shadow-sm transition-all sm:h-64 sm:p-10 ${
              current.darkFrame ? "bg-[#0d0d0d]" : "bg-white"
            }`}
          >
            <img
              src={encodeURI(current.logo)}
              alt={current.name}
              className="max-h-full max-w-full object-contain"
              loading="lazy"
            />
          </div>

          <button
            type="button"
            onClick={prev}
            aria-label={isFr ? "Partenaire précédent" : "Previous partner"}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-black/10 bg-white/95 px-3 py-2 text-lg font-bold text-foreground shadow transition hover:scale-105"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={next}
            aria-label={isFr ? "Partenaire suivant" : "Next partner"}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-black/10 bg-white/95 px-3 py-2 text-lg font-bold text-foreground shadow transition hover:scale-105"
          >
            ›
          </button>
        </div>

        <p className="mt-4 text-sm font-medium text-muted">{current.name}</p>

        <div
          className="mt-6 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label={isFr ? "Sélectionner un partenaire" : "Select a partner"}
        >
          {PARTNERS.map((partner, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={partner.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={partner.name}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-full transition-all ${
                  isActive
                    ? "w-6 bg-violet"
                    : "w-2.5 bg-black/25 hover:bg-black/45"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}