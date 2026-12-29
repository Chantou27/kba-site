"use client";

import { useState } from "react";
import { content } from "@/lib/content";
import { mailtoLink, whatsappLink } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";

const inputClass =
  "w-full rounded-2xl border border-line bg-background px-4 py-3.5 text-sm outline-none transition duration-300 focus:-translate-y-0.5 focus:border-magenta focus:shadow-lg focus:shadow-magenta/10";

const extra = {
  fr: { service: "Service concerné (facultatif)", choose: "Choisir un service", intro: "Dites-nous en quelques mots votre besoin, nous vous répondons rapidement.", serviceLine: "Service concerné :" },
  en: { service: "Service concerned (optional)", choose: "Choose a service", intro: "Tell us briefly what you need and we will reply quickly.", serviceLine: "Service concerned:" },
};

export function ContactForm({ lang }: { lang: Locale }) {
  const t = content[lang].contact;
  const x = extra[lang];
  const services = content[lang].serviceOptions;
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function validate() {
    if (name.trim().length < 2) return t.errors.name;
    if (message.trim().length < 3) return t.errors.message;
    return "";
  }

  function body() {
    const serviceLine = service ? `${x.serviceLine} ${service}\n\n` : "";
    return `${t.msg.intro}\n\n${serviceLine}${message.trim()}\n\n${t.msg.from} ${name.trim()}`;
  }

  return (
    <form className="space-y-5" onSubmit={(e) => e.preventDefault()} noValidate>
      <div>
        <h2 className="text-2xl font-extrabold">{t.formTitle}</h2>
        <p className="mt-1 text-sm text-muted">{x.intro}</p>
      </div>

      <div>
        <label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold">{t.name}</label>
        <input id="c-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
      </div>

      <div>
        <label htmlFor="c-service" className="mb-1.5 block text-sm font-semibold">{x.service}</label>
        <select id="c-service" value={service} onChange={(e) => setService(e.target.value)} className={inputClass}>
          <option value="">{x.choose}</option>
          {services.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="c-msg" className="mb-1.5 block text-sm font-semibold">{t.message}</label>
        <textarea id="c-msg" rows={6} value={message} placeholder={t.messagePh}
          onChange={(e) => setMessage(e.target.value)} className={inputClass} />
      </div>

      <p role="alert" className="min-h-5 text-sm font-semibold text-bordeaux">{error}</p>

      <div className="flex flex-wrap gap-3">
        <button type="button"
          onClick={() => {
            const err = validate();
            setError(err);
            if (!err) window.open(whatsappLink(body()), "_blank", "noopener,noreferrer");
          }}
          className="btn-shine btn-press rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5d]">
          {t.sendWa}
        </button>
        <a
          href={validate() ? undefined : mailtoLink(t.msg.subject, body())}
          onClick={(e) => {
            const err = validate();
            setError(err);
            if (err) e.preventDefault();
          }}
          className="btn-press rounded-full border border-line px-7 py-3.5 text-sm font-semibold transition hover:border-magenta hover:shadow-lg">
          {t.sendMail}
        </a>
      </div>
    </form>
  );
}