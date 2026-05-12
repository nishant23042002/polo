import {
  footerNavigation,
  socialNavigation,
} from "@/constants/navigation";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--obsidian)] px-6 pb-12 pt-24 text-[var(--ivory)] md:px-12 md:pt-32">
      <div className="mb-24 grid grid-cols-1 gap-12 md:mb-32 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <h3 className="font-editorial mb-8 text-5xl italic leading-none tracking-tighter md:text-7xl">
            Join the
            <br />
            Inner Circle
          </h3>
          <p className="mb-10 max-w-sm text-sm leading-relaxed text-[rgba(246,241,232,0.55)]">
            Early access to limited drops, behind-the-loom dispatches, and invitations to
            private studio appointments.
          </p>
          <form
            aria-label="Newsletter signup"
            className="flex max-w-md border-b border-[rgba(246,241,232,0.3)] pb-4 transition-colors focus-within:border-[var(--ivory)]"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Your email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="Your email address"
              className="w-full bg-transparent text-xs uppercase tracking-widest outline-none placeholder:text-[rgba(246,241,232,0.4)]"
            />
            <button
              type="submit"
              className="text-[10px] font-bold uppercase tracking-[0.3em] transition-opacity hover:opacity-60"
            >
              Submit -&gt;
            </button>
          </form>
        </div>

        {footerNavigation.map((group, index) => (
          <div
            key={group.title}
            className={`flex flex-col gap-4 text-[10px] uppercase tracking-widest ${
              index === 0 ? "md:col-span-2 md:col-start-8" : "md:col-span-2"
            }`}
          >
            <span className="mb-2 text-[rgba(246,241,232,0.4)]">{group.title}</span>
            {group.links.map((link) => (
              <a key={link} href="#" className="transition-opacity hover:opacity-60">
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="font-editorial border-b border-[rgba(246,241,232,0.1)] pb-12 text-[18vw] italic leading-[0.85] tracking-tighter md:text-[16vw]">
        Aeterna
      </div>

      <div className="flex flex-col items-start justify-between gap-6 pt-8 md:flex-row md:items-center">
        <span className="text-[9px] uppercase tracking-widest text-[rgba(246,241,232,0.4)]">
          Copyright 2026 Aeterna Polo Ltd. - Crafted in Osaka, Japan.
        </span>
        <div className="flex flex-wrap gap-8">
          {socialNavigation.map((item) => (
            <a
              key={item}
              href="#"
              className="text-[9px] uppercase tracking-widest text-[rgba(246,241,232,0.55)] transition hover:text-[var(--ivory)]"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
