import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Yachu Hair Oil Photos: Products and Ingredients",
  description: "Explore Yachu Hair Oil bottles, product packs and ingredient photos. See the original packaging and browse the Yachu range available in Nepal.",
  alternates: { canonical: "/gallery" },
};
const images = [
  { src: "/yachu-hair-oil-bottle.png", alt: "Yachu hair oil bottle" },
  { src: "/hairfall-bottle.png", alt: "Yachu Hairfall Case hair oil bottle" },
  { src: "/dandruff.png", alt: "Yachu Dandruff Case product" },
  { src: "/baldness.png", alt: "Yachu Baldness Case product" },
  { src: "/ingredients/1 (1).png", alt: "Bhringraj herb used in Yachu hair oil" },
  { src: "/ingredients/1 (3).png", alt: "Rosemary used in Yachu hair oil" },
];
export default function Gallery() {
  return <section className="mx-auto max-w-6xl px-6 py-16">
    <h1 className="text-4xl text-forest md:text-6xl">Yachu gallery</h1>
    <p className="mt-4 mb-10">Our products and the ingredients behind them.</p>
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{images.map(image => <figure key={image.src}>
      <div className="relative aspect-square rounded-2xl bg-card"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain p-6" /></div>
      <figcaption className="mt-3">{image.alt}</figcaption>
    </figure>)}</div>
    <Link className="mt-10 inline-block underline" href="/products">Explore all products</Link>
  </section>;
}
