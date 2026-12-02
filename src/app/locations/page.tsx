import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { YACHU_LOCATIONS, yachuPhone, yachuWhatsApp } from "@/constants/constant";

export const metadata = pageMetadata(
  "Yachu Hair Oil Near Me: All Outlets in Nepal",
  "Find a Yachu Hair Oil outlet near you: Kathmandu, Lalitpur, Bhaktapur, Pokhara, Biratnagar and more. Addresses, maps, phone and hours.",
  "/locations"
);

export default function LocationsHubPage() {
  const whatsappUrl = `https://wa.me/${yachuWhatsApp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hi, I want to find the nearest Yachu Hair Oil outlet"
  )}`;

  return (
    <section className="mx-auto max-w-5xl px-6 py-12 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-forest md:text-5xl">
        Yachu Hair Oil Near Me: All Outlets in Nepal
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-neutral-700">
        Find an official Yachu Hair Oil outlet or order for home delivery across Nepal (Rs. 100 inside Kathmandu Valley, Rs. 150 outside).
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
        >
          Order on WhatsApp
        </a>
        <a
          href={`tel:${yachuPhone.replace(/\s+/g, "")}`}
          className="inline-flex items-center justify-center rounded-full border border-forest/30 px-6 py-3 text-sm font-medium text-forest transition hover:bg-forest/5"
        >
          Call {yachuPhone}
        </a>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {YACHU_LOCATIONS.map((loc) => (
          <Link
            key={loc.slug}
            href={`/buy-yachu-hair-oil/${loc.slug}`}
            className="rounded-2xl bg-card p-5 transition hover:shadow-md"
          >
            <h2 className="text-lg font-semibold text-forest">{loc.label}</h2>
            <p className="mt-1 text-sm text-neutral-600">
              View outlet details, delivery info &amp; directions
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
