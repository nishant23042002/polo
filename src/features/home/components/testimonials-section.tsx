import { testimonials } from "@/features/home/data/home-content";

export function TestimonialsSection() {
  return (
    <section className="px-6 py-24 md:px-10 md:py-32">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-16">
        {testimonials.map((item) => (
          <blockquote key={item.author} className="border-t border-[rgba(26,24,21,0.15)] pt-8">
            <p className="font-editorial mb-8 text-2xl italic leading-snug md:text-3xl">
              &quot;{item.quote}&quot;
            </p>
            <footer className="text-[10px] uppercase tracking-[0.3em] text-[rgba(26,24,21,0.5)]">
              {item.author}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
