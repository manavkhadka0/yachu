import { pageMetadata } from "@/lib/seo";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/get-query-client";
import { productsApi } from "@/services/api/products";
import { Metadata } from "next";
import Product from "./products-page";

export const metadata: Metadata = pageMetadata(
  "Yachu Products and Prices in Nepal: Oil, Shampoo, Sachets",
  "All Yachu products with prices: hair oil, 300 ml shampoo, sachets and hair fall, dandruff and baldness kits. Order online with delivery across Nepal.",
  "/products",
);

export default async function ProductsPage() {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["products"],
    queryFn: productsApi.getProducts,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Product />
    </HydrationBoundary>
  );
}
