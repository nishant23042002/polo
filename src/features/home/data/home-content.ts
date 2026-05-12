import type { LookbookItem, TestimonialItem } from "@/types/commerce";

export const marqueeItems = [
  "320 GSM Heavyweight",
  "Sea Island Cotton",
  "Made in Japan",
  "Carbon Neutral Shipping",
  "Lifetime Repairs",
  "Architectural Fit",
] as const;

export const looks: readonly LookbookItem[] = [
  {
    title: "Look 01 - The Commute",
    detail: "Navy / Cream Trouser",
    image: "/images/look-1-By-bahX-.jpg",
    offset: "",
  },
  {
    title: "Look 02 - Long Form",
    detail: "Bone White / Polo Dress",
    image: "/images/look-2-BZkRiexn.jpg",
    offset: "md:mt-24",
  },
  {
    title: "Look 03 - Profile",
    detail: "Obsidian / Knit Collar",
    image: "/images/look-3-C6WsoI7J.jpg",
    offset: "",
  },
];

export const testimonials: readonly TestimonialItem[] = [
  {
    quote:
      "The most considered polo I have ever worn. The collar holds shape after fifty washes.",
    author: "Hiroshi M. - Tokyo",
  },
  {
    quote:
      "Aeterna feels like a quiet rebellion against fast fashion. My uniform for 2026.",
    author: "Sofia L. - Copenhagen",
  },
  {
    quote:
      "Architecture you can wear. The weight, the drape, the restraint - flawless.",
    author: "Daniel K. - Seoul",
  },
];
