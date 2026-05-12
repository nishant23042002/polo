import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function buildPageMetadata({
  title,
  description,
}: {
  title: string;
  description: string;
}): Metadata {
  const resolvedTitle = `${title} | ${siteConfig.name}`;

  return {
    title: resolvedTitle,
    description,
    openGraph: {
      title: resolvedTitle,
      description,
      siteName: siteConfig.name,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
    },
  };
}
