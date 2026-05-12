import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  action: string;
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  action,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className="mb-16 flex flex-col gap-8 md:mb-24 md:flex-row md:items-end md:justify-between">
      <div>
        <span
          className={`mb-4 block text-[10px] uppercase tracking-[0.3em] ${
            dark ? "text-[rgba(246,241,232,0.45)]" : "text-[rgba(26,24,21,0.42)]"
          }`}
        >
          {eyebrow}
        </span>
        <h2 className="font-editorial text-5xl tracking-tight md:text-6xl">{title}</h2>
      </div>
      {!dark && <div className="hidden h-px flex-1 bg-[rgba(26,24,21,0.15)] md:mx-12 md:block" />}
      <a
        href="#"
        className={`w-fit border-b pb-1 text-[10px] uppercase tracking-[0.2em] transition-opacity hover:opacity-60 ${
          dark ? "border-[var(--ivory)]" : "border-[var(--obsidian)]"
        }`}
      >
        {action}
      </a>
    </div>
  );
}
