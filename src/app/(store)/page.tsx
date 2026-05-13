import { CollectionSection } from "@/features/home/components/collection-section";
import { HeroSection } from "@/features/home/components/hero-section";
import { LookbookSection } from "@/features/home/components/lookbook-section";
import { MarqueeStrip } from "@/features/home/components/marquee-strip";
import { PoloLineupSection } from "@/features/home/components/polo-lineup-section";
import { SiteFooter } from "@/features/home/components/site-footer";
import { SiteHeader } from "@/features/home/components/site-header";
import { AnnouncementBar } from "@/features/home/components/announcement-bar";
import { TestimonialsSection } from "@/features/home/components/testimonials-section";
import { TextileSection } from "@/features/home/components/textile-section";

export default function StorefrontPage() {
  return (
    <main className="bg-[var(--ivory)] text-[var(--obsidian)]">
      <AnnouncementBar />
      <SiteHeader />
      <HeroSection />
      <MarqueeStrip />
      <CollectionSection />
      <PoloLineupSection />
      <TextileSection />
      <LookbookSection />
      <TestimonialsSection />
      <SiteFooter />
    </main>
  );
}
