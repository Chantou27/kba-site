"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);

  const nav = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/services`, label: dict.nav.services },
    { href: `/${lang}/realisations`, label: dict.nav.work },
    { href: `/${lang}/a-propos`, label: dict.nav.about },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href={`/${lang}`} aria-label="KBA">
          <Logo />
        </Link>
<nav className="hidden items-center gap-2 text-sm font-medium md:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-full px-4 py-2 text-foreground/80 transition-all duration-200 hover:bg-violet/10 hover:text-violet"
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/devis"
            className="ml-2 rounded-full bg-gradient-to-r from-violet to-magenta px-6 py-2.5 font-semibold text-white shadow-md shadow-violet/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-magenta/30"
          >
            Demander un devis
          </Link>
        </nav>

        <button
          className="rounded border border-line px-3 py-2 text-sm md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? dict.nav.close : dict.nav.menu}
        </button>
      </div>

      {open && (
        <nav className="space-y-1 border-t border-line px-4 py-3 md:hidden">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded px-2 py-2">
              {n.label}
            </Link>
          ))}
          <div className="pt-2">
            <LanguageSwitcher lang={lang} />
          </div>
        </nav>
      )}
    </header>
  );
}