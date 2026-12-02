import { Metadata } from "next";
import { getPublicBlogs } from "@/lib/public-blogs";
import { BlogCard } from "@/components/blog/blog-card";
export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Yachu Blog | Hair Care, Ingredients & News",
  description: "Explore Yachu hair care guides, ingredient stories and company news from Nepal. Browse every published article.",
  alternates: { canonical: "/blog" },
};
export default async function BlogPage() {
  const posts = await getPublicBlogs();
  return <section className="mx-auto max-w-7xl px-6 py-16">
    <h1 className="text-4xl text-forest md:text-6xl">Our blog</h1>
    <p className="mt-4">Hair care guides, ingredients and news from Yachu.</p>
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{posts.map(post => <BlogCard key={post.slug} blog={post} />)}</div>
  </section>;
}
