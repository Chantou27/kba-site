"use client";

import { useState } from "react";
import { content } from "@/lib/content";
import { mailtoLink, whatsappLink } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";

const inputClass =
  "w-full rounded-xl border border-line bg-background px-4 py-3 text-sm outline-none transition focus:border-magenta";

export function ContactForm({ lang }: { lang: Locale }) {
  const t = content[lang].contact;
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function validate() {
    if (name.trim().length < 2) return t.errors.name;
    if (message.trim().length < 3) return t.errors.message;
    return "";
  }

  function body() {
    return `${t.msg.intro}\n\n${message.trim()}\n\n${t.msg.from} ${name.trim()}`;
  }

  return (
    <form className="space-y-5" onSubmit={(e) => e.preventDefault()} noValidate>
      <h2 className="text-2xl font-extrabold">{t.formTitle}</h2>
      <div>
        <label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold">{t.name}</label>
        <input id="c-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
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
          className="rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow transition hover:scale-105 hover:bg-[#1ebe5d]">
          {t.sendWa}
        </button>
        <a
          href={validate() ? undefined : mailtoLink(t.msg.subject, body())}
          onClick={(e) => {
            const err = validate();
            setError(err);
            if (err) e.preventDefault();
          }}
          className="rounded-full border border-line px-6 py-3 text-sm font-semibold transition hover:border-magenta">
          {t.sendMail}
        </a>
      </div>
    </form>
  );
}