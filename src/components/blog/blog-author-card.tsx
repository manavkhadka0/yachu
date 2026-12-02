import Image from "next/image";
import { TAuthor } from "@/types/blog";
import { getImageUrl } from "@/utils/image";

export default function BlogAuthorCard({ author, publishedAt, updatedAt, readingTime }: {
  author?: TAuthor; publishedAt: string; updatedAt: string; readingTime?: string;
}) {
  const formatDate = (date: string) => new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Kathmandu" });
  return <div className="mb-8 flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-5">
    {author?.picture && <Image src={getImageUrl(author.picture)} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />}
    <div className="min-w-0 flex-1">
      <p className="font-semibold">{author?.name || "Yachu Hair Oil"}</p>
      {author?.role && <p className="text-sm text-muted-foreground">{author.role}</p>}
      {author?.about && <p className="mt-2 text-sm text-muted-foreground">{author.about}</p>}
      <p className="mt-2 text-sm text-muted-foreground">Published <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
        {updatedAt !== publishedAt && <> · Updated <time dateTime={updatedAt}>{formatDate(updatedAt)}</time></>}
      </p>
    </div>
    {readingTime && <span className="text-sm text-muted-foreground">{readingTime} read</span>}
  </div>;
}
