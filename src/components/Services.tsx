import type { Dictionary } from "@/lib/i18n";

type ServicesProps = {
  services: Dictionary["services"];
};

const icons = ["🖨️", "👕", "🎨", "💻", "🤖", "🔒", "📈"];

export default function Services({ services }: ServicesProps) {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-card py-20 md:py-28"
    >
      {/* Couche image légèrement floutée */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 scale-105 bg-no-repeat item-end"
        style={{
          backgroundImage: "url('/images/men.png')",
          backgroundSize: "0px auto",
          backgroundPosition: "center top",
          filter: "blur(3px)",
        }}
      />

      {/* Voile très léger optionnel pour garder le texte lisible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-white/25"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-magenta">
            KBA Designs &amp; Prints
          </p>

          <h2 className="text-3xl font-extrabold md:text-5xl">
            {services.title}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted">
            {services.subtitle}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((item, index) => (
            <article
              key={item.title}
              className="group rounded-2xl border border-white/10 bg-gradient-to-br from-violet via-magenta to-bordeaux p-7 text-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-magenta/40 lg:last:col-start-2"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl backdrop-blur transition group-hover:scale-110">
                <span aria-hidden="true">{icons[index]}</span>
              </div>

              <h3 className="mb-3 text-xl font-bold transition group-hover:text-or">
                {item.title}
              </h3>

              <p className="leading-relaxed text-white/85">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}