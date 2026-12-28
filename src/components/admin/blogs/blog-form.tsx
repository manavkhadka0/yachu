"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ChevronLeft, Loader2, Plus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { blogFormSchema, BlogFormValues } from "@/schemas/blog.schemas";
import {
  useCreateBlog,
  useUpdateBlog,
  useBlogCategories,
  useBlogTags,
  useAuthors,
  useCreateTag,
} from "@/hooks/use-blogs";
import { TBlog, CreateBlogData, UpdateBlogData, TTag } from "@/types/blog";

import { TitleField } from "./form-fields/title-field";
import { ContentField } from "./form-fields/content-field";
import { ReadingDurationField } from "./form-fields/reading-duration";
import { ThumbnailImageField } from "./form-fields/thumbnail-image-field";
import { AltDescriptionField } from "./form-fields/alt-description";
import { CategorySelector } from "./form-fields/category-selector";
import { AuthorSelector } from "./form-fields/author-selector";
import { TagSelector } from "./form-fields/tag-selector";

interface BlogFormProps {
  mode: "create" | "edit";
  initialData?: TBlog;
}

export function BlogForm({ mode, initialData }: BlogFormProps) {
  const router = useRouter();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [showCategory, setShowCategory] = useState(mode === "edit");
  const [showTags, setShowTags] = useState(mode === "edit");

  const { data: categories, isLoading: categoriesLoading } =
    useBlogCategories();
  const { data: tags, isLoading: tagsLoading } = useBlogTags();
  const { data: authors, isLoading: authorsLoading } = useAuthors();

  const createBlogMutation = useCreateBlog();
  const updateBlogMutation = useUpdateBlog();
  const createTagMutation = useCreateTag();

  const form = useForm<BlogFormValues>({
    resolver: zodResolver(blogFormSchema),
    defaultValues: {
      title: "",
      blog_content: "",
      blog_duration_to_read: "",
      thumbnail_image: null,
      thumbnail_image_alt_description: "",
      category: "",
      author: 0,
      tags: [],
      is_published: false,
      meta_title: "",
      meta_description: "",
    },
  });

  // Set initial data for edit mode
  useEffect(() => {
    if (mode === "edit" && initialData && categories && tags && authors) {
      const categoryName =
        typeof initialData.category === "object"
          ? initialData.category.category_name
          : initialData.category;

      const authorId =
        typeof initialData.author === "object"
          ? initialData.author.id
          : initialData.author;

      const tagIds = Array.isArray(initialData.tags)
        ? initialData.tags.map((tag) =>
          typeof tag === "object" ? tag.id : tag
        )
        : [];

      form.reset({
        title: initialData.title || "",
        blog_content: initialData.blog_content || "",
        blog_duration_to_read: initialData.blog_duration_to_read || "",
        thumbnail_image: initialData.thumbnail_image || null,
        thumbnail_image_alt_description:
          initialData.thumbnail_image_alt_description || "",
        category: categoryName || "",
        author: authorId || 0,
        tags: tagIds,
        is_published: initialData.is_published || false,
        meta_title: initialData.meta_title || "",
        meta_description: initialData.meta_description || "",
      });

      if (initialData.thumbnail_image) {
        const imageUrl = initialData.thumbnail_image.startsWith("http")
          ? initialData.thumbnail_image
          : `${process.env.NEXT_PUBLIC_API_URL || ""}${initialData.thumbnail_image
          }`;
        setImagePreview(imageUrl);
      }

      setDataLoaded(true);
    } else if (mode === "create") {
      setDataLoaded(true);
    }
  }, [mode, initialData, form, categories, tags, authors]);

  // Handle tag creation
  const handleCreateTag = async (tagName: string): Promise<TTag> => {
    try {
      const newTag = await createTagMutation.mutateAsync({ tag_name: tagName });

      // Automatically select the newly created tag
      const currentTags = form.getValues("tags") || [];
      form.setValue("tags", [...currentTags, newTag.id], {
        shouldValidate: true,
      });

      return newTag;
    } catch (error) {
      console.error("Failed to create tag:", error);
      throw error;
    }
  };

  // Updated handleImageChange method for BlogForm component
  const handleImageChange = (file: File | null) => {
    if (file) {
      // Validate file before processing
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!file.type.startsWith("image/")) {
        toast.error("Please select a valid image file");
        return;
      }

      if (file.size > maxSize) {
        toast.error("File size must be less than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.onerror = () => {
        toast.error("Failed to read the image file");
      };
      reader.readAsDataURL(file);

      // Set the actual File object, not the data URL
      form.setValue("thumbnail_image", file, { shouldValidate: true });
    } else {
      setImagePreview(null);
      form.setValue("thumbnail_image", null, { shouldValidate: true });
    }
  };

  // Updated transformFormDataToApiData method
  const transformFormDataToApiData = (
    values: BlogFormValues
  ): CreateBlogData | UpdateBlogData => {
    return {
      title: values.title,
      blog_content: values.blog_content,
      blog_duration_to_read: values.blog_duration_to_read,
      thumbnail_image: values.thumbnail_image, // Keep as File object or null
      thumbnail_image_alt_description: values.thumbnail_image_alt_description,
      category: values.category || "",
      author: values.author,
      tags: values.tags || [],
      is_published: values.is_published ?? false,
      meta_title: values.meta_title || "",
      meta_description: values.meta_description || "",
    };
  };

  const onSubmit = async (values: BlogFormValues) => {
    try {
      const transformedData = transformFormDataToApiData(values);

      if (mode === "create") {
        await createBlogMutation.mutateAsync({
          blogData: transformedData as CreateBlogData,
        });
        await fetch("/api/revalidate", { method: "POST" }).catch(() => {});
        toast.success("Blog post created successfully!");
        router.push("/admin/blogs");
      } else if (mode === "edit" && initialData) {
        await updateBlogMutation.mutateAsync({
          slug: initialData.slug,
          blogData: transformedData as UpdateBlogData,
        });
        await fetch("/api/revalidate", { method: "POST" }).catch(() => {});
        toast.success("Blog post updated successfully!");
        router.push("/admin/blogs");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error(
        `Failed to ${mode === "create" ? "create" : "update"
        } blog post. Please try again.`
      );
    }
  };

  const isLoading = categoriesLoading || tagsLoading || authorsLoading;
  const isSubmitting =
    createBlogMutation.isPending || updateBlogMutation.isPending;

  if (isLoading || !categories || !tags || !authors) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p className="text-sm text-muted-foreground">Loading form data...</p>
      </div>
    );
  }

  if (mode === "edit" && !dataLoaded) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p className="text-sm text-muted-foreground">Loading blog data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {/* Top Header */}
          <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 px-4 md:px-8 py-3.5 flex items-center justify-between -xs">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-gray-600 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{mode === "create" ? "Add New Blog" : "Edit Blog"}</span>
            </button>

            <div className="flex items-center gap-2.5">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => router.back()}
                disabled={isSubmitting}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg px-4"
              >
                Discard
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={isSubmitting}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-lg px-4"
              >
                {isSubmitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Save Changes
              </Button>
            </div>
          </div>

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: Title, Content, Featured Image */}
              <div className="lg:col-span-2 space-y-6">
                <TitleField control={form.control} />
                <ContentField control={form.control} />

                <div className="pt-2 space-y-4">
                  <ThumbnailImageField
                    control={form.control}
                    imagePreview={imagePreview}
                    onImageChange={handleImageChange}
                  />
                  <AltDescriptionField control={form.control} />
                </div>
              </div>

              {/* Right Column: Author, Reading Time, Category, Tags, SEO */}
              <div className="space-y-4 text-left">
                <div className="rounded-xl border border-gray-200/80 bg-white p-4 space-y-4 text-left">
                  <AuthorSelector
                    authors={authors}
                    control={form.control}
                    name="author"
                    label="Author"
                  />
                  <ReadingDurationField control={form.control} />
                </div>

                {/* Quick Toggle Pills */}
                <div className="flex flex-wrap items-center justify-start gap-2">
                  {!showCategory && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setShowCategory(true)}
                      className="rounded-full border-gray-200 text-gray-700 hover:bg-gray-50 gap-1.5"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Category
                    </Button>
                  )}
                  {!showTags && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setShowTags(true)}
                      className="rounded-full border-gray-200 text-gray-700 hover:bg-gray-50 gap-1.5"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Tags
                    </Button>
                  )}
                </div>

                {showCategory && (
                  <CategorySelector
                    categories={categories}
                    control={form.control}
                    name="category"
                    label="Category"
                  />
                )}

                {showTags && (
                  <TagSelector
                    tags={tags || []}
                    control={form.control}
                    name="tags"
                    label="Tags"
                    onCreateTag={handleCreateTag}
                  />
                )}

                <div className="rounded-xl border border-gray-200/80 bg-white p-4 space-y-4 text-left">
                  <FormField
                    control={form.control}
                    name="meta_title"
                    render={({ field }) => (
                      <FormItem className="text-left">
                        <FormLabel>Meta Title</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="SEO meta title"
                            {...field}
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="meta_description"
                    render={({ field }) => (
                      <FormItem className="text-left">
                        <FormLabel>Meta Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="SEO meta description"
                            rows={3}
                            {...field}
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
