"use client";

import Link from "next/link";
import { Check, ChevronRight, MessageCircle, Truck } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { OIL_TIERS, whatsappOrderUrl, type OfferTier } from "@/constants/offers";

interface PriceBundleSectionProps {
  onOrder: (source: string, tier?: OfferTier) => void;
}

const PACK_DETAILS: Record<number, { subtitle: string; points: string[] }> = {
  1: {
    subtitle: "Ideal to start your twice-weekly routine",
    points: [
      "1 bottle of Yachu Hair Oil (made in Nepal)",
      "33 natural herbs & botanical oils",
      "Cash on Delivery across Nepal",
    ],
  },
  2: {
    subtitle: "Consistent 2–3 month scalp care supply",
    points: [
      "2 bottles of Yachu Hair Oil",
      "Rs. 2,500 per bottle",
      "Great for couples or family sharing",
    ],
  },
  3: {
    subtitle: "Save Rs. 900 compared to Rs. 7,500",
    points: [
      "3 bottles of Yachu Hair Oil (Rs. 2,200/bottle)",
      "Save Rs. 900 (12% bundle discount)",
      "Best value for full hair fall & growth cycle",
    ],
  },
};

export default function PriceBundleSection({ onOrder }: PriceBundleSectionProps) {
  return (
    <section id="pricing" className="relative bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Transparent pricing"
          title="Yachu Hair Oil Price in Nepal & Bundle Savings"
          description="1 bottle costs Rs. 2,500, 2 bottles cost Rs. 5,000, and the 3-bottle bundle is Rs. 6,600 (save Rs. 900 instead of Rs. 7,500)."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {OIL_TIERS.map((tier) => {
            const detail = PACK_DETAILS[tier.qty];
            const savings = tier.originalPrice - tier.price;

            return (
              <div
                key={tier.qty}
                className={`relative flex flex-col justify-between rounded-3xl border p-7 transition-all ${
                  tier.best
                    ? "border-forest bg-forest text-cream shadow-2xl"
                    : "border-border bg-card text-foreground shadow-sm hover:border-forest/30"
                }`}
              >
                {tier.best && (
                  <span className="absolute -top-3 right-6 rounded-full bg-gold px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest">
                    Best Value · Save Rs. {savings.toLocaleString()}
                  </span>
                )}

                <div>
                  <h3
                    className={`font-display text-2xl font-bold ${
                      tier.best ? "text-cream" : "text-forest"
                    }`}
                  >
                    {tier.label}
                  </h3>
                  <p
                    className={`mt-1 text-sm ${
                      tier.best ? "text-cream/80" : "text-foreground/65"
                    }`}
                  >
                    {detail?.subtitle}
                  </p>

                  <div className="mt-6 flex items-baseline gap-3">
                    <span className="font-display text-4xl font-bold tabular-nums">
                      Rs. {tier.price.toLocaleString()}
                    </span>
                    {tier.originalPrice > tier.price && (
                      <span
                        className={`text-base line-through tabular-nums ${
                          tier.best ? "text-cream/60" : "text-foreground/45"
                        }`}
                      >
                        Rs. {tier.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <ul className="mt-6 space-y-2.5 text-sm">
                    {detail?.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.best ? "text-gold" : "text-forest"
                          }`}
                        />
                        <span
                          className={
                            tier.best ? "text-cream/90" : "text-foreground/80"
                          }
                        >
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOrder("pricing", tier)}
                  className={`group mt-8 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full font-medium transition-all ${
                    tier.best
                      ? "bg-cream text-forest hover:bg-cream/90"
                      : "bg-forest text-cream hover:bg-forest/90"
                  }`}
                >
                  Order {tier.label}
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-foreground/75">
          <span className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-gold" />
            Delivery charge: Rs. 100 inside Kathmandu Valley · Rs. 150 outside
            Valley
          </span>
          <Link
            href={whatsappOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-forest underline-offset-4 hover:underline"
          >
            <MessageCircle className="h-4 w-4" />
            Order via WhatsApp (+977 9709066929)
          </Link>
        </div>
      </div>
    </section>
  );
}

