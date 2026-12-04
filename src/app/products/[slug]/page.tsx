import Link from "next/link";
import { cache } from "react";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/get-query-client";
import { productsApi } from "@/services/api/products";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL, plainText } from "@/lib/seo";
import { getImageUrl } from "@/utils/image";
import { getItemUnitPrice } from "@/services/lib/utils";
import { JsonLd } from "@/components/seo/json-ld";
import { LatestPosts } from "@/components/blog/latest-posts";
import ProductDetail from "./product-details";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 3600;
const getProduct = cache(async (slug: string) => {
  const product = (await productsApi.getProducts()).find(product => product.slug === slug);
  if (!product) notFound();
  return product;
});
export async function generateStaticParams() {
  return (await productsApi.getProducts()).map(product => ({ slug: product.slug }));
}
// Admin copy may contain pasted line breaks, including inside hyphenated words.
function normalizeMetadata(value?: string | null) {
  return value?.replace(/-[ \t]*[\r\n]+\s*/g, "-").replace(/\s+/g, " ").trim();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  const title = normalizeMetadata(product.meta_title) || `${product.title} | Yachu Nepal`;
  const description = normalizeMetadata(product.meta_description) || `Buy ${product.title} for Rs. ${getItemUnitPrice(product, 1).toLocaleString("en-US")} in Nepal. View product details and order online with cash on delivery.`.slice(0, 160);
  return { title, description, alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title, description, url: `${SITE_URL}/products/${product.slug}`, images: [getImageUrl(product.image1)] },
    twitter: { card: "summary_large_image", title, description, images: [getImageUrl(product.image1)] } };
}
export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const [product, products] = await Promise.all([getProduct(slug), productsApi.getProducts()]);
  const queryClient = getQueryClient();
  queryClient.setQueryData(["product", slug], product);
  queryClient.setQueryData(["products"], products);
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Product", name: product.title,
      description: plainText(product.description || product.title), image: getImageUrl(product.image1), sku: String(product.id),
      brand: { "@type": "Brand", name: "Yachu" },
      offers: {
        "@type": "Offer",
        url: `${SITE_URL}/products/${product.slug}`,
        priceCurrency: "NPR",
        price: getItemUnitPrice(product, 1),
        availability: "https://schema.org/InStock",
        hasMerchantReturnPolicy: {
          "@type": "MerchantReturnPolicy",
          applicableCountry: "NP",
          returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
        },
        shippingDetails: {
          "@type": "OfferShippingDetails",
          shippingRate: {
            "@type": "MonetaryAmount",
            value: 100,
            currency: "NPR",
          },
          shippingDestination: {
            "@type": "DefinedRegion",
            addressCountry: "NP",
          },
          deliveryTime: {
            "@type": "ShippingDeliveryTime",
            handlingTime: {
              "@type": "QuantitativeValue",
              minValue: 0,
              maxValue: 1,
              unitCode: "DAY",
            },
            transitTime: {
              "@type": "QuantitativeValue",
              minValue: 1,
              maxValue: 3,
              unitCode: "DAY",
            },
          },
        },
        seller: { "@type": "Organization", name: "Yachu Hair Oil" },
      }
    }} />
    <HydrationBoundary state={dehydrate(queryClient)}><ProductDetail params={params} /></HydrationBoundary>
    <nav aria-label="Product guides" className="mx-auto max-w-7xl px-6 py-8">
      <h2 className="text-2xl font-semibold text-forest">Before You Choose Your Oil</h2>
      <ul className="mt-4 flex flex-wrap gap-5 text-base text-forest">
        <li><Link className="underline underline-offset-4" href="/yachu-hair-oil-ingredients">Ingredient Guide</Link></li>
        <li><Link className="underline underline-offset-4" href="/how-to-use">How to Use</Link></li>
      </ul>
    </nav>
    <LatestPosts />
  </>;
}
