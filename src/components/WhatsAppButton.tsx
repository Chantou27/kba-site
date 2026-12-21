"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const WHATSAPP_NUMBER = "237652262823"; // sans le + ni les espaces

const texts = {
  fr: {
    open: "Discuter sur WhatsApp",
    close: "Fermer la discussion",
    minimize: "Réduire",
    title: "KBA Designs & Prints",
    greeting: "Bonjour, parlez-nous de votre projet 😊",
    placeholder: "Rédigez votre message…",
    send: "Envoyer sur WhatsApp",
    emoji: "Ajouter un emoji",
  },
  en: {
    open: "Chat on WhatsApp",
    close: "Close the chat",
    minimize: "Minimise",
    title: "KBA Designs & Prints",
    greeting: "Hello, tell us about your project 😊:)",
    placeholder: "Write your message…",
    send: "Send on WhatsApp",
    emoji: "Add an emoji",
  },
};

type Sent = { text: string; time: string };

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16 3C8.82 3 3 8.82 3 16c0 2.54.73 5.02 2.11 7.13L3.77 28.2l5.23-1.37A12.92 12.92 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.8c-2.12 0-4.2-.57-6.01-1.64l-.43-.26-3.1.81.83-3.02-.28-.44A10.74 10.74 0 0 1 5.2 16c0-5.96 4.84-10.8 10.8-10.8S26.8 10.04 26.8 16 21.96 26.8 16 26.8zm5.92-8.09c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.52-.16-.74.16-.22.32-.85 1.06-1.04 1.28-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.91-1.79-2.23-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.32-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.37c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.92-.78 2.19-1.54.27-.76.27-1.41.19-1.54-.08-.13-.3-.21-.62-.37z" />
    </svg>
  );
}

export function WhatsAppButton({ label }: { label?: string }) {
  const pathname = usePathname();
  const lang = pathname?.startsWith("/en") ? "en" : "fr";
  const t = texts[lang];

  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [greetTime, setGreetTime] = useState("");
  const [sent, setSent] = useState<Sent[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  function now() {
    return new Date().toLocaleTimeString(lang === "fr" ? "fr-FR" : "en-GB", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function toggle() {
    if (!open && !greetTime) setGreetTime(now());
    setOpen(!open);
  }

  function send() {
    const text = message.trim();
    if (!text) return;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent((list) => [...list, { text, time: now() }]);
    setMessage("");
  }

  // Fermer avec la touche Échap
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Mettre le curseur dans la zone de texte à l'ouverture
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Descendre en bas quand un message est ajouté
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [sent, open]);

  const canSend = message.trim().length > 0;

  return (    <div  suppressHydrationWarning className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">

      {open && (
        <div
          role="dialog"
          aria-label={t.title}
          className="flex h-[min(28rem,65vh)] w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl bg-card shadow-2xl ring-1 ring-black/5"
        >
          {/* En-tête vert */}
          <div className="flex items-center gap-3 bg-[#5aa585] px-4 py-3 text-white">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#25D366]">
              <WhatsAppIcon className="h-7 w-7" />
            </span>
            <p className="flex-1 text-sm font-bold">{t.title}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.minimize}
              className="rounded-full p-1.5 transition hover:bg-white/20"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>

          {/* Zone de discussion */}
          <div
            className="flex-1 space-y-2 overflow-y-auto p-4"
            style={{
              backgroundColor: "#ece7df",
              backgroundImage: "radial-gradient(#d8d0c4 1.2px, transparent 1.2px)",
              backgroundSize: "18px 18px",
            }}
          >
            <div className="max-w-[85%] rounded-xl rounded-tl-none bg-white px-3 py-2 text-sm text-black shadow-sm">
              <p>{t.greeting}</p>
              <p className="mt-0.5 text-[10px] text-black/50">{greetTime}</p>
            </div>

            {sent.map((m, i) => (
              <div
                key={i}
                className="ml-auto max-w-[85%] rounded-xl rounded-tr-none bg-[#d9fdd3] px-3 py-2 text-sm text-black shadow-sm"
              >
                <p className="whitespace-pre-wrap break-words">{m.text}</p>
                <p className="mt-0.5 text-right text-[10px] text-black/50">{m.time}</p>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Zone de saisie */}
          <div className="flex items-center gap-2 bg-[#ece7df] p-3">
            <div className="flex flex-1 items-center gap-2 rounded-full bg-white px-3 py-2">
              <button
                type="button"
                onClick={() => {
                  setMessage((m) => m + "😊");
                  inputRef.current?.focus();
                }}
                aria-label={t.emoji}
                className="text-xl leading-none"
              >
                😊
              </button>
              <input
                ref={inputRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder={t.placeholder}
                className="min-w-0 flex-1 bg-transparent text-sm text-black outline-none placeholder:text-black/40"
              />
            </div>
            <button
              type="button"
              onClick={send}
              disabled={!canSend}
              aria-label={t.send}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#25D366] text-white transition enabled:hover:scale-105 disabled:bg-[#c5d3e0]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                <path d="M3.4 20.4 21 12 3.4 3.6 3.3 10.1 15 12 3.3 13.9z" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Bouton flottant :  chantou WhatsApp quand c'est fermé, croix rouge quand c'est ouvert */}
      {open ? (
        <button
          type="button"
          onClick={toggle}
          aria-label={t.close}
          aria-expanded={true}
          className="grid h-14 w-14 place-items-center rounded-full bg-[#e8696b] text-white shadow-lg transition hover:scale-105"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      ) : (
        <button
          type="button"
          onClick={toggle}
          aria-label={label ?? t.open}
          aria-expanded={false}
          className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5d]"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span className="hidden sm:inline">{label ?? t.open}</span>
        </button>
      )}
    </div>
  );
}