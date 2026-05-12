"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--ivory)] px-6 text-[var(--obsidian)]">
      <section className="max-w-xl text-center" aria-labelledby="storefront-error-title">
        <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[rgba(26,24,21,0.55)]">
          Storefront unavailable
        </p>
        <h1
          id="storefront-error-title"
          className="font-editorial mb-6 text-5xl tracking-tight md:text-6xl"
        >
          Something interrupted the experience.
        </h1>
        <button type="button" onClick={reset} className="button-solid bg-[var(--obsidian)] text-[var(--ivory)]">
          Try Again
        </button>
      </section>
    </main>
  );
}
