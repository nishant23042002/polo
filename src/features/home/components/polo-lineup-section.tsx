import Image from "next/image";
import { products } from "@/features/catalog/data/products";

type LineupDetail = {
  fit: string;
  fabric: string;
  weight: string;
  palette: string;
  sizes: string;
  finish: string;
  image: string;
  swatch: string;
  imageTone: string;
};

const lineupDetails: Record<string, LineupDetail> = {
  "the-meridian-pique": {
    fit: "Tailored regular",
    fabric: "Sea Island pique",
    weight: "320 GSM",
    palette: "Charcoal",
    sizes: "XS-XXL",
    finish: "Structured collar",
    image: "/images/lineup-meridian-pique.jpg",
    swatch: "bg-[#383b3d]",
    imageTone: "brightness-[0.94] contrast-[1.02] saturate-[0.88]",
  },
  "zenith-box-fit": {
    fit: "Relaxed box",
    fabric: "Heavy jersey",
    weight: "340 GSM",
    palette: "Bone White",
    sizes: "S-XXL",
    finish: "Dropped shoulder",
    image: "/images/lineup-zenith-box-fit.jpg",
    swatch: "bg-[#eee9dd]",
    imageTone: "brightness-[0.98] contrast-[0.96] saturate-[0.82]",
  },
  "the-archivist-knit": {
    fit: "Heritage knit",
    fabric: "Silk-cotton rib",
    weight: "300 GSM",
    palette: "Deep Olive",
    sizes: "XS-XL",
    finish: "Ribbed placket",
    image: "/images/lineup-archivist-knit.jpg",
    swatch: "bg-[#394126]",
    imageTone: "brightness-[0.95] contrast-[1.01] saturate-[0.9]",
  },
  "nocturne-rib-polo": {
    fit: "Slim rib",
    fabric: "Compact rib cotton",
    weight: "330 GSM",
    palette: "Ink Black",
    sizes: "XS-XXL",
    finish: "Knit placket",
    image: "/images/lineup-nocturne-rib.jpg",
    swatch: "bg-[#20242a]",
    imageTone: "brightness-[0.92] contrast-[1.04] saturate-[0.82]",
  },
  "atlas-long-sleeve": {
    fit: "Easy tailored",
    fabric: "Mercerized jersey",
    weight: "310 GSM",
    palette: "Warm Taupe",
    sizes: "S-XXL",
    finish: "Long sleeve",
    image: "/images/lineup-atlas-long-sleeve.jpg",
    swatch: "bg-[#98856b]",
    imageTone: "brightness-[0.97] contrast-[0.98] saturate-[0.82]",
  },
  "solace-resort-polo": {
    fit: "Open relaxed",
    fabric: "Open knit cotton",
    weight: "280 GSM",
    palette: "Clay Stone",
    sizes: "XS-XL",
    finish: "Resort collar",
    image: "/images/lineup-solace-resort.jpg",
    swatch: "bg-[#8b6755]",
    imageTone: "brightness-[0.95] contrast-[1.02] saturate-[0.86]",
  },
  "cove-terry-polo": {
    fit: "Soft regular",
    fabric: "Brushed cotton terry",
    weight: "295 GSM",
    palette: "Mist Blue",
    sizes: "XS-XXL",
    finish: "Camp collar",
    image: "/images/lineup-cove-terry-polo.jpg",
    swatch: "bg-[#667b7c]",
    imageTone: "brightness-[0.97] contrast-[0.98] saturate-[0.84]",
  },
  "monolith-zip-polo": {
    fit: "Sharp regular",
    fabric: "Smooth interlock",
    weight: "325 GSM",
    palette: "Graphite",
    sizes: "S-XXL",
    finish: "Half zip",
    image: "/images/lineup-monolith-zip-polo.jpg",
    swatch: "bg-[#30302e]",
    imageTone: "brightness-[0.92] contrast-[1.04] saturate-[0.8]",
  },
};

const collectionNotes = ["Premium essentials", "Neutral wardrobe tones", "Designed for daily rotation"] as const;

export function PoloLineupSection() {
  return (
    <section
      id="lineup"
      className="bg-[var(--ivory)] py-24 text-[var(--obsidian)] md:py-36"
    >
      <div className="mx-auto max-w-[112rem]">
        <div className="mb-6 bg-[var(--obsidian)] px-6 py-14 text-[var(--ivory)] md:px-10 md:py-16">
          <div className="mb-14 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div>
              <span className="mb-5 block text-[10px] uppercase tracking-[0.34em] text-[rgba(246,241,232,0.48)]">
                Premium Polo Edit
              </span>
              <h2 className="font-editorial max-w-3xl text-5xl leading-[0.98] md:text-7xl">
                A refined wardrobe of <span className="italic">modern polos.</span>
              </h2>
            </div>

            <div className="grid gap-8 lg:justify-items-end">
              <p className="max-w-xl text-sm leading-loose text-[rgba(246,241,232,0.66)] md:text-base">
                A clean retail edit of crisp pique, relaxed jersey, rib knit, long sleeve, and resort
                collar polos. Each piece is styled with the same restrained color language, premium
                texture, and quiet confidence as the rest of the collection.
              </p>

              <div className="grid w-full gap-3 sm:grid-cols-3 lg:max-w-xl">
                {collectionNotes.map((note) => (
                  <div
                    key={note}
                    className="border border-[rgba(246,241,232,0.16)] px-4 py-4 text-[10px] uppercase tracking-[0.22em] text-[rgba(246,241,232,0.58)] transition-colors duration-500 hover:border-[rgba(246,241,232,0.42)] hover:text-[var(--ivory)]"
                  >
                    {note}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-7 border-y border-[rgba(246,241,232,0.16)] py-6 md:flex-row md:items-end md:justify-between">
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="font-editorial text-4xl">{String(products.length).padStart(2, "0")}</div>
                <div className="mt-1 text-[9px] uppercase tracking-[0.24em] text-[rgba(246,241,232,0.42)]">
                  Polos
                </div>
              </div>
              <div>
                <div className="font-editorial text-4xl">07</div>
                <div className="mt-1 text-[9px] uppercase tracking-[0.24em] text-[rgba(246,241,232,0.42)]">
                  Fits
                </div>
              </div>
              <div>
                <div className="font-editorial text-4xl">01</div>
                <div className="mt-1 text-[9px] uppercase tracking-[0.24em] text-[rgba(246,241,232,0.42)]">
                  System
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-5 md:justify-end">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[rgba(246,241,232,0.48)]">
                New season essentials
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product, index) => {
            const detail = lineupDetails[product.slug];

            return (
              <article
                key={product.slug}
                className="group relative flex min-h-full flex-col border border-[rgba(26,24,21,0.12)] bg-[rgba(222,214,200,0.2)] transition-colors duration-500 hover:border-[rgba(26,24,21,0.3)] hover:bg-[rgba(222,214,200,0.34)] focus-within:border-[rgba(26,24,21,0.3)]"
              >
                <a
                  href={`/products/${product.slug}`}
                  aria-label={`View ${product.name}`}
                  className="relative block aspect-[5/6] overflow-hidden bg-[var(--stone)]"
                >
                  <Image
                    src={detail.image}
                    alt={product.name}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className={`object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.025] ${detail.imageTone}`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(26,24,21,0.04),transparent_38%,rgba(26,24,21,0.72))] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-within:opacity-100" />
                  <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.28em] text-[rgba(246,241,232,0.82)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={`h-3 w-3 rounded-full ${detail.swatch}`} />
                  </div>
                  <div className="pointer-events-none absolute bottom-5 left-5 right-5 translate-y-3 opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="grid grid-cols-2 gap-3 border-t border-[rgba(246,241,232,0.22)] pt-4 text-[9px] uppercase tracking-[0.2em] text-[rgba(246,241,232,0.78)]">
                      <span>{detail.fabric}</span>
                      <span className="text-right">{detail.weight}</span>
                      <span>{detail.sizes}</span>
                      <span className="text-right">{detail.finish}</span>
                    </div>
                  </div>
                </a>

                <div className="flex flex-1 flex-col gap-7 p-5 md:p-6">
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      {product.badge && (
                        <span className="mb-3 block text-[9px] uppercase tracking-[0.24em] text-[var(--olive)]">
                          {product.badge}
                        </span>
                      )}
                      <h3 className="font-editorial text-3xl leading-none md:text-4xl">
                        {product.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[rgba(26,24,21,0.58)]">
                        {product.detail}
                      </p>
                    </div>
                    <span className="text-sm">{product.price}</span>
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-5 border-t border-[rgba(26,24,21,0.14)] pt-5">
                    <div>
                      <span className="block text-[9px] uppercase tracking-[0.24em] text-[rgba(26,24,21,0.38)]">
                        Fit
                      </span>
                      <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-[rgba(26,24,21,0.66)]">
                        {detail.fit}
                      </span>
                    </div>
                    <a
                      href={`/products/${product.slug}`}
                      className="border-b border-[var(--obsidian)] pb-1 text-[10px] uppercase tracking-[0.22em] transition-opacity hover:opacity-60"
                    >
                      View Piece
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
