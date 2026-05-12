import Image from "next/image";
import { looks } from "@/features/home/data/home-content";
import { SectionHeading } from "@/shared/ui/section-heading";

export function LookbookSection() {
  return (
    <section
      id="lookbook"
      className="bg-[var(--obsidian)] px-6 py-24 text-[var(--ivory)] md:px-10 md:py-40"
    >
      <SectionHeading
        eyebrow="Editorial - Volume I"
        title={
          <>
            The <span className="italic">Lookbook</span>
          </>
        }
        action="Shop the Look"
        dark
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-10">
        {looks.map((look) => (
          <figure key={look.title} className={`group ${look.offset}`}>
            <div className="mb-4 aspect-[3/4] overflow-hidden bg-[rgba(246,241,232,0.05)]">
              <div className="relative h-full w-full">
                <Image
                  src={look.image}
                  alt={look.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition duration-[1400ms] group-hover:scale-[1.05]"
                />
              </div>
            </div>
            <figcaption className="flex flex-col gap-2 text-[10px] uppercase tracking-[0.2em] sm:flex-row sm:items-baseline sm:justify-between">
              <span>{look.title}</span>
              <span className="text-[rgba(246,241,232,0.5)]">{look.detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
