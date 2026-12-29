export function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#1f0a38] via-[#3b1566] to-[#b3237f] py-16 text-white sm:py-20">
      <div className="kba-blob pointer-events-none absolute -left-16 -top-10 h-56 w-56 rounded-full bg-magenta/40 blur-3xl" />
      <div className="kba-blob pointer-events-none absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-or/25 blur-3xl [animation-delay:-4s]" />
      <div className="relative mx-auto max-w-6xl px-4">
        <h1 className="kba-rise text-3xl font-extrabold sm:text-5xl">{title}</h1>
        <span style={{ animationDelay: "0.2s" }} className="kba-rise mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-or to-magenta" />
        <p style={{ animationDelay: "0.3s" }} className="kba-rise mt-4 max-w-2xl text-white/85">{subtitle}</p>
      </div>
    </section>
  );
}