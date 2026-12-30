import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Footer({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary;
}) {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#230c3d] via-[#3a1663] to-[#5b2a86] text-white">
      {/* Ligne dorée en haut */}
      <div className="h-1.5 w-full bg-gradient-to-r from-or via-white/70 to-or" />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        {/* Colonne 1 : Marque */}
        <div className="space-y-4">
          <Logo variant="footer" />
          <p className="text-sm font-semibold uppercase tracking-wider text-or">
            {dict.hero.tagline}
          </p>
          <p className="text-sm leading-relaxed text-white/90">
            {dict.meta.description}
          </p>
        </div>

        {/* Colonne 2 : Navigation */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold tracking-tight text-white">
            Navigation
          </h2>
          <ul className="space-y-2.5 text-base">
            {[
              { href: `/${lang}`, label: dict.nav.home },
              { href: `/${lang}/services`, label: dict.nav.services },
              { href: `/${lang}/realisations`, label: dict.nav.work },
              { href: `/${lang}/blog`, label: "Blog" },
              { href: `/${lang}/a-propos`, label: dict.nav.about },
              { href: `/${lang}/contact`, label: dict.nav.contact },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-white/90 transition-all duration-200 hover:translate-x-1 hover:bg-violet hover:text-white"
                >
                  <ArrowRight className="h-4 w-4 text-or transition group-hover:translate-x-0.5" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href={`/${lang}/devis`}
                className="btn-shine btn-press inline-flex items-center gap-2 rounded-full bg-or px-6 py-3 text-sm font-bold text-[#1f0a38] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                {dict.nav.quote}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Colonne 3 : Contacts */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold tracking-tight text-white">
            Contact KBA
          </h2>
          <ul className="space-y-3 text-sm sm:text-base">
            <li className="flex items-center gap-3 rounded-xl bg-white/10 p-2.5 text-white">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15 text-or">
                <MapPin className="h-5 w-5" />
              </span>
              <span>Yaoundé, Cameroun</span>
            </li>
            <li>
              <a
                href="tel:+237652262823"
                className="flex items-center gap-3 rounded-xl bg-white/10 p-2.5 text-white transition hover:bg-violet"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15 text-or">
                  <Phone className="h-5 w-5" />
                </span>
                <span>+237 652 262 823 (WhatsApp)</span>
              </a>
            </li>
            <li>
              <a
                href="tel:+237692958481"
                className="flex items-center gap-3 rounded-xl bg-white/10 p-2.5 text-white transition hover:bg-violet"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15 text-or">
                  <Phone className="h-5 w-5" />
                </span>
                <span>+237 692 958 481</span>
              </a>
            </li>
            <li>
              <a
                href="mailto:kbadesignsprints@gmail.com"
                className="flex items-center gap-3 rounded-xl bg-white/10 p-2.5 text-white transition hover:bg-violet"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15 text-or">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="break-all">kbadesignsprints@gmail.com</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Barre du bas */}
      <div className="border-t border-white/15 bg-[#1b0830]/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-5 text-sm text-white/85 sm:flex-row">
          <p>
            © 2026 KBA Designs & Prints.{" "}
            {lang === "fr" ? "Tous droits réservés." : "All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}