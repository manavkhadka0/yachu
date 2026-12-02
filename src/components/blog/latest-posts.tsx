import Link from "next/link";
import { getPublicBlogs } from "@/lib/public-blogs";
import { BlogCard } from "./blog-card";

export async function LatestPosts() {
  const posts = (await getPublicBlogs()).slice(0, 3);
  if (!posts.length) return null;
  return <section className="bg-card py-16"><div className="mx-auto max-w-7xl px-6">
    <h2 className="mb-8 text-4xl text-forest">From the blog</h2>
    <div className="grid gap-6 md:grid-cols-3">{posts.map(post => <BlogCard key={post.slug} blog={post} />)}</div>
    <Link className="mt-8 inline-block underline" href="/blog">Read all posts</Link>
  </div></section>;
}
