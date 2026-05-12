export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--ivory)] px-6 text-[var(--obsidian)]">
      <section className="max-w-xl text-center" aria-labelledby="not-found-title">
        <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[rgba(26,24,21,0.55)]">
          Page not found
        </p>
        <h1 id="not-found-title" className="font-editorial text-5xl tracking-tight md:text-6xl">
          This destination does not exist.
        </h1>
      </section>
    </main>
  );
}
