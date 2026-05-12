import type { ProductCardItem } from "@/types/commerce";

export const products: readonly ProductCardItem[] = [
  {
    slug: "the-meridian-pique",
    name: "The Meridian Pique",
    detail: "Charcoal / Sea Island Cotton",
    price: "$185",
    image: "/images/polo-1-CiFg3dNh.jpg",
    badge: "New Arrival",
    offset: "",
  },
  {
    slug: "zenith-box-fit",
    name: "Zenith Box Fit",
    detail: "Bone White / Heavyweight Jersey",
    price: "$210",
    image: "/images/polo-2-UThye0Hr.jpg",
    badge: "",
    offset: "md:mt-16",
  },
  {
    slug: "the-archivist-knit",
    name: "The Archivist Knit",
    detail: "Deep Olive / Silk-Cotton",
    price: "$245",
    image: "/images/polo-3-Bd_BSJG7.jpg",
    badge: "Limited",
    offset: "",
  },
];
