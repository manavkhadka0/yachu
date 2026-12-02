import { cache } from "react";
import { blogAPI } from "@/services/api/blogs";
import { TBlog } from "@/types/blog";

export const getPublicBlogs = cache(async () => {
  const posts: TBlog[] = [];
  let page = 1;
  while (true) {
    const response = await blogAPI.getBlogs({ page, page_size: 100, is_published: true });
    posts.push(...response.results.filter(post => post.is_published !== false));
    if (!response.next) break;
    page++;
  }
  return posts.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
});
