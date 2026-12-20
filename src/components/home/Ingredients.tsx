"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { INGREDIENTS } from "@/constants/ingredients";
import SectionHeading from "./SectionHeading";

type Ingredient = (typeof INGREDIENTS)[number];

function IngredientChip({
  ing,
  size = "md",
  containerSize = 640,
}: {
  ing: Ingredient;
  size?: "sm" | "md";
  containerSize?: number;
}) {
  const chipSize = size === "sm" ? containerSize * 0.086 : containerSize * 0.1;

  return (
    <div
      title={`${ing.en} (${ing.np})`}
      className="flex items-center justify-center overflow-hidden rounded-full border-2 border-slate-100 bg-white shadow-sm transition-all duration-300 hover:scale-110 hover:border-gold hover:shadow-xl"
      style={{ width: chipSize, height: chipSize }}
    >
      {ing.emoji ? <Image
        src={ing.emoji}
        alt={`${ing.en} (${ing.np}) ingredient used in Yachu hair oil`}
        width={96}
        height={96}
        className="h-full w-full object-contain"
      /> : <span className="px-1 text-center text-[9px] leading-tight text-forest">{ing.en}</span>}
    </div>
  );
}

const Ingredients = ({ embedded = false }: { embedded?: boolean }) => {
  const inner = INGREDIENTS.slice(0, 12);
  const outer = INGREDIENTS.slice(12);
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(640);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(([entry]) => {
      setSize(entry.contentRect.width);
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const outerRadius = size * 0.469; // ~300px at 640
  const innerRadius = size * 0.281; // ~180px at 640

  return (
    <section
      id="ingredients"
      className={embedded ? "relative my-10 overflow-hidden rounded-2xl bg-card py-10 md:py-14" : "relative overflow-hidden bg-card py-20 md:py-28"}
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Born of the earth"
          title="Inside the 33 Natural Ingredients in Yachu Hair Oil"
          description="Every bottle blends 33 Nepali herbs and botanicals chosen for hair fall control, dandruff relief, and scalp health."
          size={embedded ? "sm" : "default"}
        />

        <div
          aria-hidden="true"
          ref={containerRef}
          className="relative mx-auto flex aspect-square items-center justify-center"
          style={{ width: "min(640px, 100%)" }}
        >
          {/* Dotted Rings */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 640 640" className="h-full w-full opacity-20">
              <circle
                cx="320"
                cy="320"
                r="180"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
              <circle
                cx="320"
                cy="320"
                r="300"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
            </svg>
          </div>

          {/* Outer Ring */}
          <div className="absolute inset-0 animate-spin-slow motion-reduce:animate-none">
            {outer.map((ing, i) => {
              const angle = (i / outer.length) * 360;
              return (
                <div
                  key={ing.en}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${outerRadius}px) rotate(-${angle}deg)`,
                  }}
                >
                  <IngredientChip ing={ing} size="sm" containerSize={size} />
                </div>
              );
            })}
          </div>

          {/* Inner Ring */}
          <div className="absolute inset-0 animate-counter-spin motion-reduce:animate-none">
            {inner.map((ing, i) => {
              const angle = (i / inner.length) * 360;
              return (
                <div
                  key={ing.en}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${innerRadius}px) rotate(-${angle}deg)`,
                  }}
                >
                  <IngredientChip ing={ing} size="md" containerSize={size} />
                </div>
              );
            })}
          </div>

          {/* Center Disc */}
          <div
            className="relative z-10 flex flex-col items-center justify-center rounded-full border-4 border-card bg-gradient-to-br from-forest to-bark text-cream shadow-2xl"
            style={{ width: size * 0.275, height: size * 0.275 }}
          >
            <div
              className="font-display leading-none"
              style={{ fontSize: size * 0.094 }}
            >
              33
            </div>
            <div
              className="mt-1 uppercase tracking-[0.3em] text-cream/80"
              style={{ fontSize: size * 0.016 }}
            >
              Wild herbs
            </div>
            <div
              className="mt-1 font-script text-gold"
              style={{ fontSize: size * 0.031 }}
            >
              from Nepal
            </div>
          </div>
        </div>

        {/* Full list */}
        <div className="mx-auto mt-16 max-w-6xl">
          <h3 className="mb-3 font-display text-2xl text-forest md:text-center md:text-3xl">
            All 33 Natural Ingredients &amp; Scalp Benefits
          </h3>
          <p className="mx-auto mb-8 max-w-2xl text-sm text-foreground/70 md:text-center md:text-base">
            Complete breakdown of the 33 herbs and oils in Yachu Hair Oil and
            how each supports hair fall control, dandruff relief, and new hair
            growth.
          </p>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {INGREDIENTS.map((ing, index) => (
              <li
                key={ing.en}
                className="flex min-w-0 items-start gap-3 rounded-2xl border border-forest/10 bg-white p-4 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-md"
              >
                {ing.emoji ? (
                  <Image
                    src={ing.emoji}
                    alt={`${ing.en} (${ing.np}) — ${ing.benefit}`}
                    width={48}
                    height={48}
                    className="h-11 w-11 shrink-0 object-contain"
                  />
                ) : (
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest/10 text-xs font-bold text-forest">
                    {index + 1}
                  </span>
                )}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-sm font-semibold text-forest md:text-base">
                      {index + 1}. {ing.en}
                    </span>
                    <span
                      lang="ne"
                      className="font-devanagari text-xs text-forest/70 md:text-sm"
                    >
                      ({ing.np})
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-foreground/70 md:text-sm">
                    {ing.benefit}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
export default Ingredients;
