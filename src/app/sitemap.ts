import { MetadataRoute } from "next";
import { SITE_URL, canonicalBlogSlug } from "@/lib/seo";
import { getPublicBlogs } from "@/lib/public-blogs";
import { productsApi } from "@/services/api/products";
import { YACHU_LOCATIONS } from "@/constants/constant";
export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, products] = await Promise.all([getPublicBlogs(), productsApi.getProducts()]);
  const paths = ["", "/about", "/contact", "/how-to-use", "/products", "/blog", "/gallery", "/locations", "/reviews", "/hair-oil-for-hairfall", "/hair-growth-oil", "/hair-oil-for-dandruff", "/hair-oil-price-in-nepal", "/nepali-hair-oil", "/original-yachu-hair-oil", "/how-to-order", "/shipping-policy", "/refund-policy", "/privacy-policy", "/terms", "/purchase", "/instant-order", "/info", "/dashain-dhamaka", "/price-guess"];
  return [
    ...paths.map(path => ({ url: `${SITE_URL}${path || "/"}` })),
    ...products.map(product => ({ url: `${SITE_URL}/products/${product.slug}` })),
    ...posts.map(post => ({ url: `${SITE_URL}/blog/${canonicalBlogSlug(post.slug)}`, lastModified: new Date(post.updated_at) })),
    ...YACHU_LOCATIONS.map(location => ({ url: `${SITE_URL}/buy-yachu-hair-oil/${location.slug}` })),
  ];
}
