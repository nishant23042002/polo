export default function Loading() {
  return (
    <main
      aria-label="Loading storefront"
      className="min-h-screen bg-[var(--ivory)] text-[var(--obsidian)]"
    >
      <div className="h-[34px] bg-[var(--obsidian)]" />
      <div className="h-screen animate-pulse bg-[linear-gradient(180deg,rgba(26,24,21,0.12),rgba(26,24,21,0.02))]" />
    </main>
  );
}
