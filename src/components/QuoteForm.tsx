"use client";

import { useEffect, useState } from "react";
import { content } from "@/lib/content";
import { mailtoLink, whatsappLink } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";

const inputClass =
  "w-full rounded-xl border border-line bg-background px-4 py-3 text-sm outline-none transition focus:border-magenta";

export function QuoteForm({ lang }: { lang: Locale }) {
  const t = content[lang].quote;
  const options = content[lang].serviceOptions;

  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [details, setDetails] = useState({ description: "", quantity: "", date: "" });
  const [contact, setContact] = useState({ name: "", phone: "", email: "" });
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

    // Date minimale =  chantou pour les datedemain (au moins 24 h), à l'heure locale du visiteur
  const [minDate, setMinDate] = useState("");
  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const pad = (n: number) => String(n).padStart(2, "0");
    setMinDate(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
  }, []);

  function toggle(i: number) {
    setSelected((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  }

  function validate(s: number): string {
    if (s === 0 && selected.length === 0) return t.errors.service;
    if (s === 1 && details.description.trim().length < 3) return t.errors.description;

        if (s === 1 && details.date && minDate && details.date < minDate)
      return lang === "fr"
        ? "La date de livraison doit être au moins 24 h après aujourd'hui (à partir de demain)."
        : "The delivery date must be at least 24 hours from now (tomorrow or later).";
    if (s === 2) {
      if (contact.name.trim().length < 2) return t.errors.name;
      if (contact.phone.replace(/\D/g, "").length < 8) return t.errors.phone;
    }
    return "";
  }

  function next() {
    const err = validate(step);
    setError(err);
    if (!err) setStep(step + 1);
  }

  function buildMessage() {
    const m = t.msg;
    const lines = [
      m.intro,
      "",
      `${m.services} : ${[...selected].sort((a, b) => a - b).map((i) => options[i]).join(", ")}`,
      `${m.project} : ${details.description.trim()}`,
    ];
    if (details.quantity.trim()) lines.push(`${m.quantity} : ${details.quantity.trim()}`);
    if (details.date) lines.push(`${m.date} : ${details.date}`);
    lines.push(`${m.name} : ${contact.name.trim()}`);
    lines.push(`${m.phone} : ${contact.phone.trim()}`);
    if (contact.email.trim()) lines.push(`${m.email} : ${contact.email.trim()}`);
    return lines.join("\n");
  }

  function sendWhatsApp() {
    const err = validate(2);
    setError(err);
    if (err) return;
    window.open(whatsappLink(buildMessage()), "_blank", "noopener,noreferrer");
    setDone(true);
  }

  function reset() {
    setStep(0);
    setSelected([]);
    setDetails({ description: "", quantity: "", date: "" });
    setContact({ name: "", phone: "", email: "" });
    setError("");
    setDone(false);
  }

  if (done) {
    return (
      <div className="rounded-3xl border border-line bg-card p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-violet to-magenta text-white">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 12 5 5 9-10" />
          </svg>
        </div>
        <h2 className="text-2xl font-extrabold">{t.sentTitle}</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">{t.sentText}</p>
        <button type="button" onClick={reset} className="mt-6 rounded-full border border-line px-6 py-3 text-sm font-semibold transition hover:border-magenta">
          {t.again}
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-line bg-card p-6 shadow-sm sm:p-10">
      {/* Indicateur d'étapes */}
      <ol className="mb-8 flex items-center gap-2" aria-label="Étapes">
        {t.steps.map((label, i) => (
          <li key={label} className="flex flex-1 items-center gap-2">
            <span
              aria-current={i === step ? "step" : undefined}
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold ${
                i <= step ? "bg-gradient-to-br from-violet to-magenta text-white" : "border border-line text-muted"
              }`}
            >
              {i + 1}
            </span>
            <span className={`hidden text-sm font-semibold sm:inline ${i === step ? "" : "text-muted"}`}>{label}</span>
            {i < t.steps.length - 1 && <span className="h-px flex-1 bg-line" aria-hidden="true" />}
          </li>
        ))}
      </ol>

      {step === 0 && (
        <fieldset>
          <legend className="text-xl font-extrabold">{t.step1Title}</legend>
          <p className="mt-1 text-sm text-muted">{t.step1Hint}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {options.map((label, i) => {
              const on = selected.includes(i);
              return (
                <label
                  key={label}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                    on ? "border-magenta bg-magenta/10" : "border-line hover:border-magenta"
                  }`}
                >
                  <input type="checkbox" checked={on} onChange={() => toggle(i)} className="h-4 w-4 accent-[#b3237f]" />
                  {label}
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <div className="space-y-5">
          <h2 className="text-xl font-extrabold">{t.step2Title}</h2>
          <div>
            <label htmlFor="q-desc" className="mb-1.5 block text-sm font-semibold">{t.description}</label>
            <textarea id="q-desc" rows={5} value={details.description} placeholder={t.descriptionPh}
              onChange={(e) => setDetails({ ...details, description: e.target.value })} className={inputClass} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="q-qty" className="mb-1.5 block text-sm font-semibold">{t.quantity}</label>
              <input id="q-qty" value={details.quantity}
                onChange={(e) => setDetails({ ...details, quantity: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label htmlFor="q-date" className="mb-1.5 block text-sm font-semibold">{t.date}</label>
              <input id="q-date" type="date" min={minDate || undefined} value={details.date}
                onChange={(e) => setDetails({ ...details, date: e.target.value })} className={inputClass} />
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <h2 className="text-xl font-extrabold">{t.step3Title}</h2>
          <div>
            <label htmlFor="q-name" className="mb-1.5 block text-sm font-semibold">{t.name}</label>
            <input id="q-name" autoComplete="name" value={contact.name}
              onChange={(e) => setContact({ ...contact, name: e.target.value })} className={inputClass} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="q-phone" className="mb-1.5 block text-sm font-semibold">{t.phone}</label>
              <input id="q-phone" type="tel" autoComplete="tel" value={contact.phone}
                onChange={(e) => setContact({ ...contact, phone: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label htmlFor="q-email" className="mb-1.5 block text-sm font-semibold">{t.email}</label>
              <input id="q-email" type="email" autoComplete="email" value={contact.email}
                onChange={(e) => setContact({ ...contact, email: e.target.value })} className={inputClass} />
            </div>
          </div>

          <div className="rounded-xl bg-background p-4 text-sm">
            <p className="mb-2 font-bold">{t.recap}</p>
            <p className="whitespace-pre-wrap text-muted">
              {[...selected].sort((a, b) => a - b).map((i) => options[i]).join(" · ")}
              {"\n"}
              {details.description}
            </p>
          </div>
          <p className="text-xs text-muted">{t.privacy}</p>
        </div>
      )}

      <p role="alert" className="mt-4 min-h-5 text-sm font-semibold text-bordeaux">{error}</p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        {step > 0 ? (
          <button type="button" onClick={() => { setError(""); setStep(step - 1); }}
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold transition hover:border-magenta">
            {t.back}
          </button>
        ) : <span />}

        {step < 2 ? (
          <button type="button" onClick={next}
            className="rounded-full bg-gradient-to-r from-violet to-magenta px-8 py-3 text-sm font-bold text-white shadow transition hover:scale-105">
            {t.next}
          </button>
        ) : (
          <div className="flex flex-wrap gap-3">
            <a
              href={validate(2) ? undefined : mailtoLink(t.msg.subject, buildMessage())}
              onClick={(e) => {
                const err = validate(2);
                setError(err);
                if (err) e.preventDefault();
                else setDone(true);
              }}
              className="rounded-full border border-line px-6 py-3 text-sm font-semibold transition hover:border-magenta"
            >
              {t.sendMail}
            </a>
            <button type="button" onClick={sendWhatsApp}
              className="rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow transition hover:scale-105 hover:bg-[#1ebe5d]">
              {t.sendWa}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}