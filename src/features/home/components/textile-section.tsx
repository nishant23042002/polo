import Image from "next/image";

const textileMetrics = [
  ["320 GSM", "Heavyweight"],
  ["100%", "Traceable"],
  ["0%", "Polyester"],
] as const;

export function TextileSection() {
  return (
    <section className="grid min-h-[80vh] grid-cols-1 mb-24 items-stretch md:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-24 md:px-20 md:py-32">
        <span className="mb-6 text-[10px] font-semibold uppercase tracking-[0.4em] text-[var(--olive)]">
          Textile Integrity
        </span>
        <h2 className="font-editorial mb-8 text-5xl leading-[1.05] md:text-6xl">
          Woven for the <br />
          <span className="italic">Next Decade.</span>
        </h2>
        <p className="mb-12 max-w-md text-sm leading-loose text-[rgba(26,24,21,0.62)] md:text-base">
          Our proprietary Aeterna weave pairs the breathability of Japanese linen with the
          structural permanence of long-staple Supima cotton. Each garment is engineered to
          outlive a season - and a decade.
        </p>
        <div className="grid max-w-md grid-cols-3 gap-6">
          {textileMetrics.map(([value, label]) => (
            <div key={label}>
              <div className="font-editorial mb-2 text-2xl md:text-3xl">{value}</div>
              <div className="text-[9px] uppercase tracking-widest text-[rgba(26,24,21,0.45)]">
                {label}
              </div>
            </div>
          ))}
        </div>
        <a
          href="#"
          className="mt-12 w-fit border-b border-[var(--obsidian)] pb-1 text-[10px] uppercase tracking-[0.3em] transition-opacity hover:opacity-60"
        >
          The Process
        </a>
      </div>
      <div className="relative min-h-[60vh] mx-12 overflow-hidden md:min-h-full">
        <Image
          src="/images/fabric-Ck3MU4fH.png"
          alt="Macro fabric detail"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
