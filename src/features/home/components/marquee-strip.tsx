import { marqueeItems } from "@/features/home/data/home-content";

export function MarqueeStrip() {
  return (
    <section className="overflow-hidden border-y border-[rgba(26,24,21,0.1)] bg-[var(--ivory)]">
      <div className="marquee-window py-5">
        <div className="marquee-track">
          {[0, 1, 2].map((group) => (
            <div
              key={group}
              aria-hidden={group > 0}
              className="marquee-group"
            >
              {marqueeItems.map((item) => (
                <span
                  key={`${group}-${item}`}
                  className="mx-10 flex shrink-0 items-center gap-10 text-[11px] uppercase tracking-[0.3em]"
                >
                  {item}
                  <span className="inline-block h-1 w-1 rounded-full bg-[rgba(26,24,21,0.4)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
