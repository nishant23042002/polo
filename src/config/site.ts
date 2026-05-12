import type { Metadata } from "next";
import { env } from "@/config/env";

export const siteConfig = {
  name: "Aeterna",
  title: "Aeterna - Premium Polo Collection",
  description:
    "A fashion-forward polo shirt landing page recreated in Next.js, Tailwind CSS, and Framer Motion.",
  url: env.siteUrl,
} as const;

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};
