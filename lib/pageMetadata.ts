import type { Metadata } from "next";

const siteName = "GardenMD";
const images = [{ url: "/og-image.png", width: 1200, height: 630, alt: siteName }];

/**
 * Title, canonical, Open Graph, and Twitter tags for one page. Next.js replaces
 * the layout's openGraph object wholesale instead of merging it, so a page that
 * sets only a title would keep the homepage's social tags.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = false
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Use the title as is, without the "| GardenMD" suffix. */
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName, images, type },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] }
  };
}
