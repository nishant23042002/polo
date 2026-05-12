import Image from "next/image";
import { getFeaturedProducts } from "@/services/catalog-service";
import { SectionHeading } from "@/shared/ui/section-heading";

export async function CollectionSection() {
  const products = await getFeaturedProducts();

  return (
    <section id="collection" className="px-6 py-24 md:px-10 md:py-40">
      <SectionHeading
        eyebrow="Drop 01 - Essentials"
        title={
          <>
            Refined <span className="italic">Silhouettes</span>
          </>
        }
        action="View All Items"
      />

      <div className="grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-3">
        {products.map((product) => (
          <article key={product.name} className={`group cursor-pointer ${product.offset}`}>
            <div className="relative mb-6 aspect-[3/4] overflow-hidden bg-[var(--stone)]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition duration-[1200ms] group-hover:scale-[1.04]"
              />
              {product.badge && (
                <span className="absolute right-4 top-4 bg-[rgba(246,241,232,0.88)] px-3 py-1 text-[9px] uppercase tracking-widest">
                  {product.badge}
                </span>
              )}
              <button
                type="button"
                aria-label={`Quick add ${product.name}`}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-4 bg-[var(--obsidian)] px-6 py-3 text-[10px] uppercase tracking-[0.3em] text-[var(--ivory)] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
              >
                Quick Add
              </button>
            </div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest">
                  {product.name}
                </h3>
                <p className="mt-1 text-[11px] text-[rgba(26,24,21,0.55)]">
                  {product.detail}
                </p>
              </div>
              <span className="text-sm">{product.price}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
