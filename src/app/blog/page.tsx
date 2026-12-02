import { pageMetadata } from "@/lib/seo";
import { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { getPublicBlogs } from "@/lib/public-blogs";
import { BlogCard } from "@/components/blog/blog-card";

export const revalidate = 3600;
const PAGE_SIZE = 16;

type Props = {
  searchParams: Promise<{ page?: string }>;
};
function parsePage(page?: string) {
  if (page === undefined) return 1;
  if (!/^[1-9]\d*$/.test(page) || !Number.isSafeInteger(Number(page))) notFound();
  if (page === "1") permanentRedirect("/blog");
  return Number(page);
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { page } = await searchParams;
  const currentPage = parsePage(page);
  const title =
    currentPage > 1
      ? `Yachu Blog: Hair Fall, Dandruff and Hair Care Tips - Page ${currentPage}`
      : "Yachu Blog: Hair Fall, Dandruff and Hair Care Tips";
  const description =
    "Practical hair care from Yachu: hair fall, dandruff, hair growth, winter and summer routines, and how to get the most from hair oil.";
  const path = currentPage > 1 ? `/blog?page=${currentPage}` : "/blog";

  return pageMetadata(title, description, path);
}

export default async function BlogPage({ searchParams }: Props) {
  const { page } = await searchParams;
  const posts = await getPublicBlogs();
  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const currentPage = parsePage(page);
  if (currentPage > totalPages) notFound();
  const paginatedPosts = posts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const pageHref = (p: number) => (p <= 1 ? "/blog" : `/blog?page=${p}`);

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="text-4xl text-forest md:text-6xl">Our blog</h1>
      <p className="mt-4">Hair care guides, ingredients and news from Yachu.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {paginatedPosts.map((post) => (
          <BlogCard key={post.slug} blog={post} />
        ))}
      </div>

      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
          className="mt-12 flex flex-wrap items-center justify-center gap-2"
        >
          {currentPage > 1 && (
            <Link
              href={pageHref(currentPage - 1)}
              className="rounded-md border px-3 py-2 text-sm hover:bg-muted"
            >
              Previous
            </Link>
          )}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={pageHref(p)}
              aria-current={p === currentPage ? "page" : undefined}
              className={`rounded-md border px-3 py-2 text-sm ${
                p === currentPage
                  ? "border-forest bg-forest text-white"
                  : "hover:bg-muted"
              }`}
            >
              {p}
            </Link>
          ))}
          {currentPage < totalPages && (
            <Link
              href={pageHref(currentPage + 1)}
              className="rounded-md border px-3 py-2 text-sm hover:bg-muted"
            >
              Next
            </Link>
          )}
        </nav>
      )}
    </section>
  );
}
