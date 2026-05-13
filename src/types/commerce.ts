export type ProductBadge = "New Arrival" | "Limited" | "Signature" | "Online Only" | "";

export interface ProductCardItem {
  slug: string;
  name: string;
  detail: string;
  price: string;
  image: string;
  badge: ProductBadge;
  offset: string;
}

export interface LookbookItem {
  title: string;
  detail: string;
  image: string;
  offset: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
}

export interface FooterNavigationGroup {
  title: string;
  links: readonly string[];
}
