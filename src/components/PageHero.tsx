export function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#1f0a38] via-[#3b1566] to-[#b3237f] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-3xl font-extrabold sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-white/85">{subtitle}</p>
      </div>
    </section>
  );
}