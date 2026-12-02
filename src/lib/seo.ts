export const SITE_URL = "https://www.yachunepal.com";
export const canonicalBlogSlug = (slug: string) =>
  slug === "benifits-of-using-yachu-hair-oil" ? "benefits-ofyachu-hair-oil" : slug;
export const sourceBlogSlug = (slug: string) =>
  slug === "benefits-ofyachu-hair-oil" ? "benifits-of-using-yachu-hair-oil" : slug;
export function plainText(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
}
