"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Header({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const nav = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/services`, label: dict.nav.services },
    { href: `/${lang}/realisations`, label: dict.nav.work },
    { href: `/${lang}/blog`, label: "Blog" },
    { href: `/${lang}/a-propos`, label: dict.nav.about },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  // Le menu se referme tout seul : changement de page, défilement, touche Échap
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const startY = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - startY) > 30) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === `/${lang}` ? pathname === href : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href={`/${lang}`} aria-label="KBA">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`relative py-1 transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-gradient-to-r after:from-violet after:to-magenta after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100 ${
                isActive(n.href) ? "font-semibold text-foreground after:scale-x-100" : "text-muted after:scale-x-0"
              }`}
            >
              {n.label}
            </Link>
          ))}
          <Link
            href={`/${lang}/devis`}
            className="btn-shine btn-press rounded-full bg-gradient-to-r from-violet to-magenta px-5 py-2 font-semibold text-white shadow transition hover:scale-105"
          >
            {dict.nav.quote}
          </Link>
        </nav>

        {/* Bouton menu : trois barres qui se transforment en croix */}
        <button
          type="button"
          aria-label={open ? dict.nav.close : dict.nav.menu}
          aria-expanded={open}
          className="btn-press grid h-11 w-11 place-items-center rounded-full border border-line md:hidden"
          onClick={() => setOpen(!open)}
        >
          <span className="relative block h-4 w-5" aria-hidden="true">
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-foreground transition-all duration-300 ${open ? "top-[7px] rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-5 rounded bg-foreground transition-all duration-300 ${open ? "scale-x-0 opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-foreground transition-all duration-300 ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
          </span>
        </button>
      </div>

      {/* Menu mobile : il se déroule vers le bas et se rétracte vers le haut */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out md:hidden ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        inert={!open}
      >
        <nav className="overflow-hidden">
          <div className="space-y-1 border-t border-line px-4 py-3">
            {nav.map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${i * 55}ms` : "0ms" }}
                className={`block rounded-xl px-3 py-3 transition duration-500 active:bg-card ${open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"} ${isActive(n.href) ? "bg-card font-semibold text-magenta" : ""}`}
              >
                {n.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href={`/${lang}/devis`}
                onClick={() => setOpen(false)}
                className="btn-shine btn-press block rounded-full bg-gradient-to-r from-violet to-magenta px-5 py-3 text-center font-semibold text-white"
              >
                {dict.nav.quote}
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}