import Image from "next/image";
import type { Dictionary } from "@/lib/i18n";
import { serviceDetailImages, serviceImages } from "@/lib/services-data";

type ServicesProps = {
  services: Dictionary["services"];
};

export default function Services({ services }: ServicesProps) {
  return (
    <section id="services" className="bg-card px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-magenta">
            KBA Designs & Prints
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
              className="group overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-br from-[#4b2d73] via-[#6e2f6b] to-[#5e2a3b] text-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-magenta/40 lg:last:col-start-2"
            >
              <div className="relative h-44 w-full">
                <Image
                  src={serviceDetailImages[index]}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-7">
                <h3 className="mb-3 text-xl font-bold transition group-hover:text-or">
                  {item.title}
                </h3>

                <p className="leading-relaxed text-white/85">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}