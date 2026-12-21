import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { content } from "@/lib/content";
import { CITY, EMAIL, PHONES, whatsappLink } from "@/lib/contact";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { title: content[lang].contact.pageTitle, description: content[lang].contact.pageSubtitle };
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = content[lang].contact;

  return (
    <>
      <PageHero title={t.pageTitle} subtitle={t.pageSubtitle} />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:py-16 lg:grid-cols-5">
        <aside className="space-y-6 lg:col-span-2">
          <h2 className="text-2xl font-extrabold">{t.infoTitle}</h2>

          <div className="rounded-2xl border border-line bg-card p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-magenta">{t.address}</p>
            <p className="mt-1">{CITY}</p>
          </div>

          <div className="rounded-2xl border border-line bg-card p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-magenta">{t.phones}</p>
            <ul className="mt-1 space-y-1">
              {PHONES.map((p) => (
                <li key={p}><a className="hover:text-magenta" href={`tel:${p.replace(/\s/g, "")}`}>{p}</a></li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-card p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-magenta">{t.email}</p>
            <p className="mt-1 break-all"><a className="hover:text-magenta" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          </div>

          <a href={whatsappLink(`${t.msg.intro}`)} target="_blank" rel="noopener noreferrer"
            className="inline-block rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow transition hover:scale-105 hover:bg-[#1ebe5d]">
            {t.whatsapp}
          </a>
        </aside>

        <div className="rounded-3xl border border-line bg-card p-6 shadow-sm sm:p-10 lg:col-span-3">
          <ContactForm lang={lang} />
        </div>
      </section>
    </>
  );
}