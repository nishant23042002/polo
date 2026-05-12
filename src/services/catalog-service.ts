import { products } from "@/features/catalog/data/products";

export async function getFeaturedProducts() {
  return products;
}

export async function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug) ?? null;
}
