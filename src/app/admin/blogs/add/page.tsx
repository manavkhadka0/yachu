import { Metadata } from "next";
import Link from "next/link";
import { BlogForm } from "@/components/admin/blogs/blog-form";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export const metadata: Metadata = {
  title: "Add New Blog Post",
  description: "Create a new blog post",
};

export default function AddBlogPage() {
  return (
    <div className=" mx-auto py-6 px-5">
      <BlogForm mode="create" />
    </div>
  );
}
