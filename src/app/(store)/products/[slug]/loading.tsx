export default function ProductLoading() {
  return (
    <main className="min-h-screen bg-[var(--ivory)] px-6 py-24 text-[var(--obsidian)] md:px-10">
      <div className="mx-auto max-w-3xl animate-pulse space-y-4">
        <div className="h-3 w-40 bg-[rgba(26,24,21,0.12)]" />
        <div className="h-16 w-full bg-[rgba(26,24,21,0.12)]" />
        <div className="h-5 w-2/3 bg-[rgba(26,24,21,0.12)]" />
      </div>
    </main>
  );
}
