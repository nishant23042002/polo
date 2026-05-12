import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/features/catalog/data/products";
import { getProductBySlug } from "@/services/catalog-service";
import { buildPageMetadata } from "@/utils/seo";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return buildPageMetadata({
      title: "Product",
      description: "Aeterna product detail page.",
    });
  }

  return buildPageMetadata({
    title: product.name,
    description: product.detail,
  });
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[var(--ivory)] px-6 py-24 text-[var(--obsidian)] md:px-10">
      <section className="mx-auto max-w-3xl">
        <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-[rgba(26,24,21,0.55)]">
          Product route scaffold
        </p>
        <h1 className="font-editorial mb-4 text-5xl tracking-tight md:text-6xl">
          {product.name}
        </h1>
        <p className="text-sm leading-relaxed text-[rgba(26,24,21,0.62)]">
          {product.detail}
        </p>
      </section>
    </main>
  );
}
