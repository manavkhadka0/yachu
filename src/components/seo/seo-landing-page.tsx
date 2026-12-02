import Image from "next/image";
import Link from "next/link";
import { yachuPhone, yachuWhatsApp } from "@/constants/constant";

export interface SeoFaq {
  question: string;
  answer: string;
}

export interface SeoImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface SeoLink {
  href: string;
  label: string;
}

export interface SeoSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SeoLandingPageProps {
  h1: string;
  opening: string;
  priceSummary?: string;
  whatsappText?: string;
  images: SeoImage[];
  sections: SeoSection[];
  reviews?: string[];
  faqs: SeoFaq[];
  internalLinks: SeoLink[];
}

export function SeoLandingPage({
  h1,
  opening,
  priceSummary = "Yachu Hair Oil Rs. 2,500 · Sachet Oil (90 ml) Rs. 990 · Delivery Rs. 100 inside Kathmandu Valley, Rs. 150 outside",
  whatsappText = "Hi, I want to order Yachu Hair Oil",
  images,
  sections,
  reviews = [
    "\"Before applying Yachu Hair Oil, I had a serious hair loss problem. After using it regularly, my hair fall reduced and I now have nice, growing hair.\" — Garima Rokaha, Kalanki",
    "\"I was worried about thinning and daily hair fall, but after a few weeks of oiling with Yachu, my hair feels stronger, healthier, and is growing nicely.\" — Rabina Thapa Magar, Kalanki",
  ],
  faqs,
  internalLinks,
}: SeoLandingPageProps) {
  const whatsappUrl = `https://wa.me/${yachuWhatsApp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(whatsappText)}`;
  const telUrl = `tel:${yachuPhone.replace(/\s+/g, "")}`;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <article className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="border-b border-black/10 pb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-forest md:text-5xl">
          {h1}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-neutral-700">
          {opening}
        </p>

        {/* Above-the-fold price, WhatsApp CTA, and phone number */}
        <div className="mt-6 rounded-2xl bg-card p-5 md:p-6">
          <p className="text-sm font-medium text-forest">{priceSummary}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              Order on WhatsApp
            </a>
            <a
              href={telUrl}
              className="inline-flex items-center justify-center rounded-full border border-forest/30 px-6 py-3 text-sm font-medium text-forest transition hover:bg-forest/5"
            >
              Call {yachuPhone}
            </a>
          </div>
        </div>
      </header>

      {/* Real product/outlet/customer photos */}
      {images.length > 0 && (
        <section className="my-10 grid gap-6 sm:grid-cols-2">
          {images.map((img) => (
            <figure key={img.src} className="overflow-hidden rounded-2xl bg-card">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-contain p-4"
                />
              </div>
              {img.caption && (
                <figcaption className="px-4 pb-4 text-sm text-neutral-600">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </section>
      )}

      {/* Main content sections */}
      <div className="space-y-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-semibold text-forest">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3 leading-relaxed text-neutral-700">
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-6 text-neutral-700">
                {section.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Customer review placeholders */}
      <section className="my-12 rounded-2xl bg-card p-6">
        <h2 className="text-xl font-semibold text-forest">
          What Customers Say
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {reviews.map((rev, idx) => (
            <blockquote
              key={idx}
              className="rounded-xl border border-black/10 bg-white/70 p-4 text-sm leading-relaxed text-neutral-700"
            >
              {rev}
            </blockquote>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="my-12">
        <h2 className="text-2xl font-semibold text-forest">
          Frequently Asked Questions
        </h2>
        <dl className="mt-6 space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question} className="border-b border-black/10 pb-5">
              <dt className="font-medium text-forest">{faq.question}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-neutral-700">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Internal links */}
      <nav aria-label="Related pages" className="mt-12 border-t border-black/10 pt-8">
        <h2 className="text-lg font-semibold text-forest">Helpful Links</h2>
        <ul className="mt-3 flex flex-wrap gap-4">
          {internalLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-forest underline underline-offset-4 hover:opacity-80"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
