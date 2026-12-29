"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

type Item = { id: string; image: string; title: string };

const AUTOPLAY_MS = 5000; // délai avant de passer à l'image suivante (5 secondes)

export function ProjectCarousel({
  items,
  prevLabel,
  nextLabel,
  closeLabel = "Close",
}: {
  items: Item[];
  prevLabel: string;
  nextLabel: string;
  closeLabel?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const lastTouch = useRef(0);
  const [open, setOpen] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  // Le carousel ne tourne que s'il est visible à l'écran
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Rotation automatique : toutes les 5 s, sauf si une image est ouverte en grand
  useEffect(() => {
    if (open !== null || !visible || items.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const el = ref.current;
      const first = el?.children[0] as HTMLElement | undefined;
      if (!el || !first) return;
      if (Date.now() - lastTouch.current < 3000) return; // la personne est en train de faire défiler
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 4) return;
      const stepPx = first.offsetWidth + 16;
      const next = el.scrollLeft >= max - 4 ? 0 : Math.min(max, (Math.round(el.scrollLeft / stepPx) + 1) * stepPx);
      el.scrollTo({ left: next, behavior: "smooth" });
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [open, visible, items.length]);

  // Fenêtre agrandie : clavier + blocage du défilement de la page
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = old;
    };
  }, [open, step]);

  const btn =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl font-bold text-violet shadow transition hover:scale-110 sm:flex";
  const lbBtn =
    "absolute z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-xl font-bold text-violet shadow transition hover:scale-110";

  const current = open !== null ? items[open] : null;

  return (
    <div className="relative" ref={wrapRef}>
      <ul
        ref={ref}
        onPointerDown={() => (lastTouch.current = Date.now())}
        onWheel={() => (lastTouch.current = Date.now())}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((p, i) => (
          <li key={p.id} className="min-w-0 shrink-0 basis-[85%] snap-start sm:basis-[45%] lg:basis-[31%]">
            <figure className="overflow-hidden rounded-2xl border border-line bg-card">
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={p.title}
                className="relative block aspect-[4/3] w-full cursor-zoom-in bg-[#f1ecf6]"
              >
                <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 31vw, (min-width: 640px) 45vw, 85vw" className="object-contain p-1" />
              </button>
              <figcaption className="p-4 font-bold">{p.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {items.length > 1 && (
        <>
          <button type="button" aria-label={prevLabel} onClick={() => scroll(-1)} className={`${btn} left-2`}>‹</button>
          <button type="button" aria-label={nextLabel} onClick={() => scroll(1)} className={`${btn} right-2`}>›</button>
        </>
      )}

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="fixed inset-0 z-[100] flex flex-col bg-black/90 p-4"
          onClick={() => setOpen(null)}
        >
          <button type="button" aria-label={closeLabel} onClick={() => setOpen(null)} className={`${lbBtn} right-4 top-4`}>✕</button>
          <div className="relative min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
            <Image src={current.image} alt={current.title} fill sizes="100vw" className="object-contain" />
          </div>
          <p className="py-3 text-center font-bold text-white" onClick={(e) => e.stopPropagation()}>
            {current.title} · {open! + 1}/{items.length}
          </p>
          {items.length > 1 && (
            <>
              <button type="button" aria-label={prevLabel} onClick={(e) => { e.stopPropagation(); step(-1); }} className={`${lbBtn} left-4 top-1/2 -translate-y-1/2`}>‹</button>
              <button type="button" aria-label={nextLabel} onClick={(e) => { e.stopPropagation(); step(1); }} className={`${lbBtn} right-4 top-1/2 -translate-y-1/2`}>›</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}