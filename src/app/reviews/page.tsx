import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { testimonialsApi } from "@/services/api/testimonials";
import { getImageUrl } from "@/utils/image";
import { yachuPhone, yachuWhatsApp } from "@/constants/constant";

export const revalidate = 3600;
export const metadata = pageMetadata(
  "Yachu Hair Oil Reviews: Customer Experiences and Photos",
  "Read customer experiences published by Yachu and view their before and after photos. Explore products, usage instructions and ordering information in Nepal.",
  "/reviews",
);
export default async function ReviewsPage() {
  const reviews = (await testimonialsApi.getTestimonials()).filter(review => review.review.trim());
  return <article className="mx-auto max-w-5xl px-6 py-16">
    <h1 className="text-4xl text-forest md:text-5xl">Yachu Hair Oil reviews and customer experiences</h1>
    <p className="mt-5 max-w-3xl leading-8">These are customer accounts published in Yachu’s testimonial gallery. Their words describe personal experiences, not independently verified outcomes or a guarantee of what another person will experience. Photos are shown as supplied; the records do not include usage duration or consistent photo conditions.</p>
    <div className="my-8 flex flex-wrap gap-4">
      <a className="rounded-full bg-forest px-6 py-3 text-white" href={`https://wa.me/${yachuWhatsApp.replace(/[^0-9]/g, "")}`}>Ask about Yachu on WhatsApp</a>
      <a className="rounded-full border border-forest px-6 py-3" href={`tel:${yachuPhone.replace(/\s/g, "")}`}>Call {yachuPhone}</a>
    </div>
    <div className="space-y-8">{reviews.map(review => <section key={review.id} className="rounded-2xl border border-border bg-card p-6">
      <h2 className="text-2xl text-forest">{review.name}</h2>
      {review.source && <p className="mt-2 text-sm text-muted-foreground">Recorded source: {review.source}</p>}
      <blockquote className="my-5 text-lg leading-8">“{review.review}”</blockquote>
      <div className="grid gap-5 sm:grid-cols-2">{[{ src: review.before, label: "Before" }, { src: review.after, label: "After" }].filter(photo => photo.src).map(photo => <figure key={photo.label}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-background"><Image src={getImageUrl(photo.src!)} alt={`${photo.label} photo supplied with ${review.name}'s testimonial`} fill sizes="(max-width: 640px) 100vw, 450px" className="object-contain" /></div>
        <figcaption className="mt-2 text-sm">{photo.label}</figcaption>
      </figure>)}</div>
    </section>)}</div>
    {!reviews.length && <p className="py-8">No customer accounts are currently available. Contact the team with questions about the product.</p>}
    <nav aria-label="Related guides" className="mt-10 flex flex-wrap gap-5 border-t border-border pt-8">
      {[['/products/yachu-hair-oil', 'Product and current price'], ['/how-to-use', 'Usage instructions'], ['/how-to-order', 'Order and delivery'], ['/blog/yachu-hair-oil-benefits-what-it-does-and-what-it-doesnt', 'Benefits and limitations']].map(([href, label]) => <Link key={href} href={href} className="underline underline-offset-4">{label}</Link>)}
    </nav>
  </article>;
}
