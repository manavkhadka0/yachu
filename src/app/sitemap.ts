import { MetadataRoute } from "next";
import { SITE_URL, canonicalBlogSlug } from "@/lib/seo";
import { getPublicBlogs } from "@/lib/public-blogs";
import { productsApi } from "@/services/api/products";
import outlets from "@/content/outlets.json";
export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, products] = await Promise.all([getPublicBlogs(), productsApi.getProducts()]);
  const paths = ["/yachu-hair-oil-ingredients", "", "/about", "/contact", "/how-to-use", "/products", "/blog", "/gallery", "/locations", "/reviews", "/faq", "/order-from-abroad", "/hair-oil-for-hairfall", "/hair-growth-oil", "/hair-oil-for-dandruff", "/hair-oil-price-in-nepal", "/nepali-hair-oil", "/original-yachu-hair-oil", "/how-to-order", "/shipping-policy", "/refund-policy", "/return-policy", "/privacy-policy", "/terms", "/purchase", "/instant-order", "/dashain-dhamaka"];
  return [
    ...paths.map(path => ({ url: `${SITE_URL}${path || "/"}` })),
    ...products.map(product => ({ url: `${SITE_URL}/products/${product.slug}` })),
    ...posts.map(post => ({ url: `${SITE_URL}/blog/${canonicalBlogSlug(post.slug)}`, lastModified: new Date(post.updated_at) })),
    ...outlets.map(location => ({ url: `${SITE_URL}/buy-yachu-hair-oil/${location.slug}` })),
  ];
}
