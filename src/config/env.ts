const fallbackSiteUrl = "http://localhost:3000";

export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? fallbackSiteUrl,
} as const;
