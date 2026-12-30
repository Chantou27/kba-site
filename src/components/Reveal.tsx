"use client";

import { useEffect, useRef, useState } from "react";

type From = "up" | "left" | "right" | "zoom";

// Fait apparaître son contenu quand il entre à l'écran.
// from : d'où arrive l'élément (en bas, à gauche, à droite, ou en zoom)
export default function Reveal({
  children,
  delay = 0,
  from = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number; // en millisecondes, pour décaler les cartes les unes après les autres
  from?: From;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"ssr" | "hidden" | "shown">("ssr");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
        if (!("IntersectionObserver" in window) || el.getBoundingClientRect().top < window.innerHeight * 0.9) {
      setState("shown");
      return;
    }
    setState("hidden");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${state === "hidden" ? `reveal-hidden reveal-${from}` : "reveal-shown"} ${className}`}
      style={{ transitionDelay: state === "shown" ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}