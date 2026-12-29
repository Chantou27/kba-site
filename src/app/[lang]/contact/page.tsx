import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { content } from "@/lib/content";
import { CITY, EMAIL, PHONES, whatsappLink } from "@/lib/contact";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import Reveal from "@/components/Reveal";

const extra = {
  fr: {
    quick: "Le plus rapide",
    waText: "Écrivez-nous maintenant, avec une photo ou un fichier si vous voulez.",
    callText: "Appelez-nous directement :",
    mailText: "Pour un dossier détaillé ou un document.",
    placeText: "Services sur place et rendez-vous en ligne.",
    maps: "Voir sur Google Maps",
    mapsQuery: "KBA Designs & Prints Yaoundé",
  },
  en: {
    quick: "Fastest way",
    waText: "Message us now, with a photo or a file if you like.",
    callText: "Call us directly:",
    mailText: "For a detailed brief or a document.",
    placeText: "On-site services and online appointments.",
    maps: "View on Google Maps",
    mapsQuery: "KBA Designs & Prints Yaoundé",
  },
};

const icon = {
  chat: "M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.6-5.4A8.5 8.5 0 1 1 21 12Z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
};

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const card =
  "group relative flex items-start gap-4 overflow-hidden rounded-3xl border border-line bg-card p-5 transition duration-300 hover:-translate-y-1.5 hover:border-magenta/60 hover:shadow-2xl hover:shadow-magenta/15";
const badge =
  "kba-float grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#4b2d73] via-[#6e2f6b] to-[#b3237f] text-white shadow-lg";
const label = "text-xs font-bold uppercase tracking-widest text-magenta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: content[lang].contact.pageTitle, description: content[lang].contact.pageSubtitle };
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = content[lang].contact;
  const x = extra[lang];

  return (
    <>
      <PageHero title={t.pageTitle} subtitle={t.pageSubtitle} />
      <section className="relative overflow-hidden px-4 py-12 md:py-16">
        <div className="kba-blob pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-magenta/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-8 lg:grid-cols-5">
          <aside className="space-y-4 lg:col-span-2">
            <Reveal from="left">
              <h2 className="text-2xl font-extrabold">{t.infoTitle}</h2>
            </Reveal>

            {/* WhatsApp : la carte mise en avant */}
            <Reveal from="left" delay={80}>
              <a
                href={whatsappLink(t.msg.intro)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press group relative block overflow-hidden rounded-3xl bg-gradient-to-br from-[#1ebe5d] to-[#0f8f45] p-6 text-white shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#25D366]/30"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/15 transition duration-500 group-hover:scale-150" />
                <p className="relative text-xs font-bold uppercase tracking-widest text-white/80">{x.quick}</p>
                <div className="relative mt-2 flex items-center gap-4">
                  <span className="kba-pulse grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/20">
                    <Icon d={icon.chat} />
                  </span>
                  <div>
                    <p className="text-lg font-extrabold">{t.whatsapp}</p>
                    <p className="text-sm text-white/85">{x.waText}</p>
                  </div>
                </div>
              </a>
            </Reveal>

            <Reveal from="left" delay={160}>
              <div className={card}>
                <span className={badge} style={{ animationDelay: "0.3s" }}><Icon d={icon.phone} /></span>
                <div>
                  <p className={label}>{t.phones}</p>
                  <p className="mt-0.5 text-sm text-muted">{x.callText}</p>
                  <ul className="mt-1 space-y-0.5 font-semibold">
                    {PHONES.map((p) => (
                      <li key={p}><a className="transition hover:text-magenta" href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal from="left" delay={240}>
              <a href={`mailto:${EMAIL}`} className={card}>
                <span className={badge} style={{ animationDelay: "0.6s" }}><Icon d={icon.mail} /></span>
                <div className="min-w-0">
                  <p className={label}>{t.email}</p>
                  <p className="mt-0.5 text-sm text-muted">{x.mailText}</p>
                  <p className="mt-1 break-all font-semibold transition group-hover:text-magenta">{EMAIL}</p>
                </div>
              </a>
            </Reveal>

            <Reveal from="left" delay={320}>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.mapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={card}
              >
                <span className={badge} style={{ animationDelay: "0.9s" }}><Icon d={icon.pin} /></span>
                <div>
                  <p className={label}>{t.address}</p>
                  <p className="mt-0.5 font-semibold">{CITY}</p>
                  <p className="text-sm text-muted">{x.placeText}</p>
                  <p className="mt-1 text-sm font-semibold text-magenta">{x.maps} →</p>
                </div>
              </a>
            </Reveal>
          </aside>

          <Reveal from="right" className="lg:col-span-3">
            <div className="rounded-[2rem] bg-gradient-to-br from-violet via-magenta to-or p-[2px] shadow-xl shadow-magenta/10">
              <div className="rounded-[calc(2rem-2px)] bg-card p-6 sm:p-10">
                <ContactForm lang={lang} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}