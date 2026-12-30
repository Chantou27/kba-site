import Image from "next/image";
import logoHeader from "../../public/images/logo-1.png";
import logoFooter from "../../public/images/logo-2.png";

type LogoProps = {
  variant?: "header" | "footer";
  showName?: boolean; // mettez false si l'image contient déjà le nom
};

export function Logo({ variant = "header", showName = true }: LogoProps) {
  const isFooter = variant === "footer";

  // Import direct de l'image : Next connaît sa vraie forme,
  // donc la hauteur suffit et la largeur s'adapte toute seule.
  // Pour changer la taille : modifiez h-14 / h-16 (header) et h-16 / h-20 (footer)
  const image = (
    <Image
      src={isFooter ? logoFooter : logoHeader}
      alt="KBA Designs & Prints"
      priority={!isFooter}
      className={`w-auto object-contain ${
        isFooter ? "h-16 md:h-20" : "h-14 md:h-16"
      }`}
    />
  );

  return (
    <span className="flex items-center gap-3 font-extrabold tracking-tight">
      {isFooter ? (
        // Le fond épouse exactement la taille du logo (petit padding de 8px)
        <span className="inline-flex rounded-xl bg-white p-2 shadow-lg">
          {image}
        </span>
      ) : (
        image
      )}
      {showName && (
        <span className={`leading-none ${isFooter ? "text-white" : ""}`}>
          <span className="block text-base">KBA Designs</span>
          <span
            className={`block text-xs font-medium ${
              isFooter ? "text-white/70" : "text-muted"
            }`}
          >
            & Prints
          </span>
        </span>
      )}
    </span>
  );
}