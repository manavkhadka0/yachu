import type { Metadata } from "next";

export const SITE_URL = "https://www.yachunepal.com";
// Historic URLs and links from the SEO plan resolve to current CMS articles.
export const BLOG_ALIASES: Record<string, string> = {
  "benifits-of-using-yachu-hair-oil": "yachu-hair-oil-benefits-what-it-does-and-what-it-doesnt",
  "benefits-ofyachu-hair-oil": "yachu-hair-oil-benefits-what-it-does-and-what-it-doesnt",
  "benefits-of-yachu-hairoil": "yachu-hair-oil-benefits-what-it-does-and-what-it-doesnt",
  "benefits-of-yachu-hair-oil": "yachu-hair-oil-benefits-what-it-does-and-what-it-doesnt",
  "best-hair-growth-oil-recommended-in-nepal": "best-hair-growth-oil-in-nepal-2026-7-options-compared",
  "ingredients-of-yachu-hair-oil": "the-power-of-33-natural-ingredients-how-yachu-hair-oil-transforms-your-hair-health",
  "100-ways-to-take-care-of-hair-in-summer": "summer-hair-care-in-nepal-sweat-sun-and-monsoon-tips",
  "100-ways-to-take-care-of-hair-in-winter": "100-ways-to-take-care-of-your-hair-in-winter-the-ultimate-guide",
  "100-ways-to-take-careof-hair-in-winter": "100-ways-to-take-care-of-your-hair-in-winter-the-ultimate-guide",
  "how-to-apply-yachuhair-oil": "how-to-apply-yachu-hair-oil",
};
export const canonicalBlogSlug = (slug: string) => BLOG_ALIASES[slug] || slug;
export const sourceBlogSlug = canonicalBlogSlug;
export const normalizeMetadata = (value?: string | null) =>
  value?.replace(/\s+/g, " ").trim();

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
