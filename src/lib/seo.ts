import type { Metadata } from "next";

export const SITE_URL = "https://www.yachunepal.com";
export const canonicalBlogSlug = (slug: string) =>
  slug === "benifits-of-using-yachu-hair-oil" ? "benefits-ofyachu-hair-oil" : slug;
export const sourceBlogSlug = (slug: string) =>
  slug === "benefits-ofyachu-hair-oil" ? "benifits-of-using-yachu-hair-oil" : slug;
export function plainText(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
}

/** Keep search results and social previews consistent for editorial pages. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: `${SITE_URL}${path}`, type: "website",
      siteName: "Yachu Hair Oil",
      images: [{ url: "/yachuoil.webp", alt: "Yachu Hair Oil" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/yachuoil.webp"] },
  };
}
