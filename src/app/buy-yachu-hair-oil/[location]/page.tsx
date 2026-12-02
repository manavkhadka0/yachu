import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { MapPinIcon, Phone, ChevronRight } from "lucide-react";
import outlets from "@/content/outlets.json";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata, SITE_URL } from "@/lib/seo";
import {
  yachuPhone,
  chibekoAddress,
  chibekoVatNo,
  chibekoRegistrationNo,
} from "@/constants/constant";

type Outlet = (typeof outlets)[number];
interface Props { params: Promise<{ location: string }> }

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return outlets.map(({ slug }) => ({ location: slug }));
}

function getOutlet(slug: string) {
  const outlet = outlets.find(outlet => outlet.slug === slug);
  if (!outlet) notFound();
  return outlet;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const outlet = getOutlet((await params).location);
  return pageMetadata(
    `Yachu Hair Oil in ${outlet.label}: Outlet, Map and Price`,
    `Buy original Yachu Hair Oil in ${outlet.label}. Outlet address, opening hours, map and phone. Rs. 2,500 a bottle, or order online for home delivery.`,
    `/buy-yachu-hair-oil/${outlet.slug}`,
  );
}

function LocationSchema({ outlet }: { outlet: Outlet }) {
  const url = `${SITE_URL}/buy-yachu-hair-oil/${outlet.slug}`;
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${url}#outlet`,
        name: `Yachu Hair Oil — ${outlet.label}`,
        url,
        image: `${SITE_URL}/yachuoil.webp`,
        description: outlet.intro,
        address: {
          "@type": "PostalAddress",
          // Partial addresses remain partial until the street is confirmed.
          ...(outlet.address ? { streetAddress: outlet.address } : {}),
          addressLocality: outlet.city,
          addressCountry: "NP",
        },
        // Central support is not a verified outlet telephone.
        ...(outlet.phone ? { telephone: `+977${outlet.phone}` } : {}),
        hasMap: outlet.mapsUrl,
        // Opening days were not supplied; do not invent a weekly schedule.
        openingHoursSpecification: [{
          "@type": "OpeningHoursSpecification",
          opens: outlet.opens,
          closes: outlet.closes,
          description: "Listed hours are 10:00 AM–5:00 PM. Confirm opening days and holiday changes before visiting.",
        }],
        ...(outlet.nearby.length ? {
          areaServed: outlet.nearby.map(name => ({ "@type": "Place", name })),
        } : {}),
        brand: { "@type": "Brand", name: "Yachu Hair Oil" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: `Yachu in ${outlet.label}`, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: outlet.faqs.map(({ question, answer }) => ({
          "@type": "Question", name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  }} />;
}

export default async function BuyYachuLocationPage({ params }: Props) {
  const outlet = getOutlet((await params).location);
  const supportTel = `tel:${yachuPhone.replace(/\s/g, "")}`;

  return <>
    <LocationSchema outlet={outlet} />
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link href="/" aria-label="Yachu Hair Oil home">
            <Image src="/yachuoil.webp" alt="Yachu Hair Oil" width={56} height={56} className="h-12 w-auto object-contain" />
          </Link>
          <a href={supportTel} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-forest/20 px-4 py-2 text-sm font-semibold text-forest">
            <Phone className="h-4 w-4 shrink-0" />
            <span>Central Yachu support: {yachuPhone}</span>
          </a>
        </div>
      </header>

      <article data-outlet-article={outlet.slug}>
        <section className="overflow-hidden bg-gradient-to-br from-forest to-[oklch(0.22_0.06_150)]">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-2 md:gap-12 md:py-16">
            <div>
              <p className="flex items-center gap-2 font-script text-2xl text-gold"><MapPinIcon className="h-5 w-5" />{outlet.label}, Nepal</p>
              <h1 className="mt-2 text-balance text-4xl leading-tight text-cream sm:text-5xl">Yachu Hair Oil in {outlet.label}</h1>
              <p data-outlet-copy className="mt-5 leading-8 text-cream/90">{outlet.intro}</p>
              <Link href="/products/yachu-hair-oil" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-yellow-cta px-7 py-3 font-bold text-forest">
                Order hair oil online <ChevronRight className="h-5 w-5" />
              </Link>
            </div>
            <Image src="/hero.png" alt={`Yachu Hair Oil available through the ${outlet.label} outlet`} width={1050} height={600} priority sizes="(max-width: 768px) 100vw, 560px" className="h-auto w-full rounded-3xl border border-gold/30" />
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
          <div className="min-w-0">
            {outlet.sections.map(section => <section key={section.heading} data-outlet-copy className="mb-9">
              <h2 className="mb-3 text-2xl text-forest md:text-3xl">{section.heading}</h2>
              <p className="leading-8 text-foreground/80">{section.text}</p>
            </section>)}
            <section aria-labelledby="outlet-faq">
              <h2 id="outlet-faq" className="mb-5 text-3xl text-forest">Questions about {outlet.label}</h2>
              <div className="space-y-5">
                {outlet.faqs.map(({ question, answer }) => <div key={question} data-outlet-copy className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="mb-2 text-xl text-forest">{question}</h3>
                  <p className="leading-7 text-foreground/80">{answer}</p>
                </div>)}
              </div>
            </section>
          </div>

          <aside aria-label={`${outlet.label} outlet details`} className="h-fit rounded-2xl border border-border bg-card p-6">
            <h2 className="mb-5 text-2xl text-forest">Visit information</h2>
            <dl className="space-y-5 text-sm leading-6">
              <div><dt className="font-semibold">Address</dt><dd>{outlet.address || `${outlet.label}, ${outlet.city === outlet.label ? "Nepal" : `${outlet.city}, Nepal`}. Exact street address not yet confirmed.`}</dd></div>
              {outlet.landmark && <div><dt className="font-semibold">Landmark</dt><dd>{outlet.landmark}</dd></div>}
              <div><dt className="font-semibold">Listed hours</dt><dd>10:00 AM–5:00 PM. Confirm opening days before visiting.</dd></div>
              <div><dt className="font-semibold">Outlet phone</dt><dd>{outlet.phone ? <a href={`tel:+977${outlet.phone}`} className="underline">{outlet.phone}</a> : "Not yet confirmed. Use central Yachu support for enquiries."}</dd></div>
              <div><dt className="font-semibold">Oil application / treatment</dt><dd>{outlet.application ? "Available; ask about arrangements and fees." : "Not available at this outlet."}</dd></div>
              {outlet.nearby.length > 0 && <div><dt className="font-semibold">Areas served</dt><dd>{outlet.nearby.join(", ")}</dd></div>}
            </dl>
            <a href={outlet.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-forest underline"><MapPinIcon className="h-4 w-4" />Search Google Maps</a>
            <p className="mt-2 text-xs leading-5 text-foreground/65">This is a search link, not a verified outlet pin.</p>
            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5">
              <Link href="/how-to-use" className="text-sm underline">How to use Yachu Hair Oil</Link>
              <Link href="/shipping-policy" className="text-sm underline">Delivery information</Link>
              <Link href="/contact" className="text-sm underline">Contact central support</Link>
            </div>
          </aside>
        </div>
      </article>

      <nav aria-label="Other Yachu outlets" className="bg-card px-5 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-3xl text-forest">Explore other Yachu outlets</h2>
          <ul className="flex flex-wrap gap-3">
            {outlets.filter(other => other.slug !== outlet.slug).map(other => <li key={other.slug}>
              <Link href={`/buy-yachu-hair-oil/${other.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-border px-4 py-2 text-sm hover:border-forest">{other.label}</Link>
            </li>)}
          </ul>
        </div>
      </nav>

      <footer className="mt-auto bg-forest px-5 py-8 text-sm text-cream/80">
        <div className="mx-auto max-w-6xl space-y-2">
          <p><strong className="text-cream">Chibe Traders Pvt. Ltd.</strong> · {chibekoAddress}</p>
          <p>VAT No: {chibekoVatNo} · Reg No: {chibekoRegistrationNo} · <Link href="/privacy-policy" className="underline">Privacy</Link></p>
          <Link href="/" className="inline-block pt-2 underline">Yachu Nepal home</Link>
        </div>
      </footer>
    </div>
  </>;
}
