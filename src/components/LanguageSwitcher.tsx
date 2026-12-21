"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FR, US } from "country-flag-icons/react/3x2";
import type { Locale } from "@/lib/i18n";

const options = [
  { code: "fr", name: "Français", Flag: FR },
  { code: "en", name: "English", Flag: US },
] as const;

export function LanguageSwitcher({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  function hrefFor(target: Locale) {
    if (!pathname) return `/${target}`;
    const parts = pathname.split("/");
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  }

  // Fermer si on clique ailleurs ou si on appuie sur Échap
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const current = options.find((o) => o.code === lang) ?? options[0];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Langue / Language"
        className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold"
      >
        <current.Flag className="h-4 w-6 rounded-[2px]" />
        {current.code.toUpperCase()}
        <svg
          viewBox="0 0 24 24"
          className={`h-4 w-4 transition ${open ? "" : "rotate-180"}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <ul className="absolute bottom-full left-0 right-0 mb-3 w-40 overflow-hidden rounded-xl border border-line bg-card shadow-xl ">
          {options.map((o) => (
            <li key={o.code}>
              <Link
                href={hrefFor(o.code)}
                hrefLang={o.code}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 text-sm transition hover:bg-background ${
                  o.code === lang ? "font-bold text-magenta" : ""
                }`}
              >
                <o.Flag className="h-4 w-6 rounded-[2px]" />
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}