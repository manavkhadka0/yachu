import { cache } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { blogAPI } from "@/services/api/blogs";
import { blogQueryKeys } from "@/hooks/use-blogs";
import { getQueryClient } from "@/lib/get-query-client";
import { getPublicBlogs } from "@/lib/public-blogs";
import { canonicalBlogSlug, normalizeMetadata, plainText, SITE_URL } from "@/lib/seo";
import { getImageUrl } from "@/utils/image";
import { JsonLd } from "@/components/seo/json-ld";
import BlogDetails from "./blog-details";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 3600;
const getPost = cache(async (slug: string) => {
  const posts = await getPublicBlogs();
  if (!posts.some(post => canonicalBlogSlug(post.slug) === slug)) notFound();
  const post = await blogAPI.getBlogBySlug(slug);
  if (!post || post.is_published === false) notFound();
  return post;
});
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  const title = normalizeMetadata(post.meta_title) || post.title;
  const description = normalizeMetadata(post.meta_description) || plainText(post.blog_content || `Read ${post.title} on the Yachu blog.`).slice(0, 160);
  return {
    title, description,
    alternates: { canonical: `/blog/${canonicalBlogSlug(slug)}` },
    robots: { index: true, follow: true },
    twitter: { card: "summary_large_image", title, description, images: post.thumbnail_image ? [getImageUrl(post.thumbnail_image)] : [] },
    openGraph: { title, description, type: "article", url: `${SITE_URL}/blog/${canonicalBlogSlug(slug)}`,
      publishedTime: post.created_at, modifiedTime: post.updated_at,
      images: post.thumbnail_image ? [getImageUrl(post.thumbnail_image)] : [] },
  };
}
export async function generateStaticParams() {
  return (await getPublicBlogs()).map(post => ({ slug: canonicalBlogSlug(post.slug) }));
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  const queryClient = getQueryClient();
  queryClient.setQueryData(blogQueryKeys.detail(slug), post);
  const url = `${SITE_URL}/blog/${canonicalBlogSlug(slug)}`;
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: post.title,
      description: plainText(post.blog_content || "").slice(0, 160), mainEntityOfPage: url,
      image: getImageUrl(post.thumbnail_image), datePublished: post.created_at, dateModified: post.updated_at,
      author: { "@type": "Organization", name: post.author?.name || "Yachu Hair Oil" },
      publisher: { "@type": "Organization", name: "Yachu Hair Oil", url: SITE_URL } }} />
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement:
      [{ name: "Home", item: SITE_URL }, { name: "Blog", item: `${SITE_URL}/blog` }, { name: post.title, item: url }]
        .map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item })) }} />
    <HydrationBoundary state={dehydrate(queryClient)}><BlogDetails slug={slug} /></HydrationBoundary>
  </>;
}
