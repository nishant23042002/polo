import { products } from "@/features/catalog/data/products";

export async function getFeaturedProducts() {
  return products.slice(0, 3);
}

export async function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug) ?? null;
}
