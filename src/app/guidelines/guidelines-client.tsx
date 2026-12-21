"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Copy, Download, FileText, Sparkles } from "lucide-react";
import { toast } from "sonner";
import SectionHeading from "@/components/home/SectionHeading";
import BannerMakerDialog from "./banner-maker-dialog";
import ButtonMakerDialog from "./button-maker-dialog";

interface ColorCode {
  label: string;
  value: string;
}

interface BrandColor {
  name: string;
  role: string;
  description: string;
  swatchStyle: React.CSSProperties;
  darkText?: boolean;
  border?: boolean;
  codes: ColorCode[];
}

const BRAND_COLORS: BrandColor[] = [
  {
    name: "Green",
    role: "Primary",
    description:
      "Primary. Headlines and deep backgrounds. Text on green is white or bright gold.",
    swatchStyle: { backgroundColor: "#143614" },
    codes: [
      { label: "HEX", value: "#143614" },
      { label: "RGB", value: "20 54 20" },
      { label: "CMYK", value: "63 0 63 79" },
    ],
  },
  {
    name: "Gold",
    role: "Accent",
    description:
      "Accent. Lines, frames and buttons, as a soft metallic gradient.",
    swatchStyle: {
      background:
        "linear-gradient(135deg, #FBEAB0 0%, #D2AA4C 50%, #B88B28 100%)",
    },
    darkText: true,
    codes: [
      { label: "HEX", value: "#C09536" },
      { label: "Bright, on green", value: "#E9C766" },
      {
        label: "Gradient",
        value: "#FBEAB0 → #D2AA4C",
      },
    ],
  },
  {
    name: "Cream",
    role: "Canvas",
    description: "Canvas. A light, warm background. Pure white works too.",
    swatchStyle: { backgroundColor: "#FCF8EE" },
    darkText: true,
    border: true,
    codes: [
      { label: "HEX", value: "#FCF8EE" },
      { label: "RGB", value: "252 248 238" },
      { label: "CMYK", value: "0 2 6 1" },
    ],
  },
];

const TYPE_SCALE = [
  {
    role: "Display",
    spec: "Playfair 120",
    sample: "Naturally yours",
    className: "font-display text-4xl sm:text-5xl md:text-6xl text-[#143614]",
  },
  {
    role: "Headline",
    spec: "Playfair 72",
    sample: "Crafted in Nepal",
    className: "font-display text-3xl sm:text-4xl text-[#143614]",
  },
  {
    role: "Title",
    spec: "Inter 44",
    sample: "33 natural ingredients",
    className: "font-sans text-2xl sm:text-3xl font-semibold text-[#143614]",
  },
  {
    role: "Body",
    spec: "Inter 32",
    sample: "Massage gently into the scalp.",
    className: "font-sans text-lg sm:text-xl text-[#143614]/85",
  },
  {
    role: "Caption",
    spec: "Inter 24",
    sample: "Yachu Hair Oil",
    className: "font-sans text-sm sm:text-base text-[#143614]/75",
  },
];

const VOICE_PILLARS = [
  {
    title: "Calm",
    body: "We speak softly and simply. No shouting, no hype.",
  },
  {
    title: "Honest",
    body: "We say what is inside, and nothing we can't stand behind.",
  },
  {
    title: "Rooted",
    body: "Proud of Nepal and of the hands that make Yachu.",
  },
];

const LOGO_DONTS = [
  "Don't stretch it",
  "Don't change its colours",
  "Don't place it on busy photos",
  "Don't tilt it or add effects",
];

const REEL_BEATS = [
  {
    beat: "Hook",
    time: "0–3 s",
    detail: "A pour or the bottle, close up.",
    bg: "bg-[#143614] text-[#FCF8EE]",
  },
  {
    beat: "Ritual",
    time: "3–12 s",
    detail: "Hands, drops, a slow scalp massage.",
    bg: "bg-[#224d22] text-[#FCF8EE]",
  },
  {
    beat: "Message",
    time: "12–22 s",
    detail: "One line on screen, nothing more.",
    bg: "bg-[#efe5c9] text-[#143614]",
  },
  {
    beat: "End card",
    time: "22–30 s",
    detail: "Bottle on its podium, logo, Shop now.",
    bg: "bg-[#C09536] text-[#143614]",
  },
];

const QUICK_NAV = [
  { href: "#mark", label: "Logo & Mark" },
  { href: "#brand-kit", label: "Brand Kit Downloads" },
  { href: "#colors", label: "Colors" },
  { href: "#typography", label: "Typography" },
  { href: "#voice", label: "Voice & Tone" },
  { href: "#imagery", label: "Patterns" },
  { href: "#social", label: "Posts & Stories" },
  { href: "#reels", label: "Reels (9:16)" },
  { href: "#banners", label: "Banners" },
];

interface AssetItem {
  title: string;
  subtitle?: string;
  src: string;
  filename: string;
  previewBg?: "cream" | "green" | "white";
  aspect?: "square" | "video" | "portrait" | "wide";
}

const PATTERN_ASSETS: AssetItem[] = [
  {
    title: "Post Waves — Gold",
    subtitle: "For dark green posts",
    src: "/Yachu-Brand-Kit/patterns/waves-post-gold.png",
    filename: "waves-post-gold.png",
    previewBg: "green",
    aspect: "square",
  },
  {
    title: "Post Waves — Green",
    subtitle: "For cream & white posts",
    src: "/Yachu-Brand-Kit/patterns/waves-post-green.png",
    filename: "waves-post-green.png",
    previewBg: "cream",
    aspect: "square",
  },
  {
    title: "Slide Waves — Gold",
    subtitle: "For dark green slides",
    src: "/Yachu-Brand-Kit/patterns/waves-slide-gold.png",
    filename: "waves-slide-gold.png",
    previewBg: "green",
    aspect: "video",
  },
  {
    title: "Slide Waves — Green",
    subtitle: "For cream & white slides",
    src: "/Yachu-Brand-Kit/patterns/waves-slide-green.png",
    filename: "waves-slide-green.png",
    previewBg: "cream",
    aspect: "video",
  },
  {
    title: "Story Waves — Gold",
    subtitle: "For dark green stories (9:16)",
    src: "/Yachu-Brand-Kit/patterns/waves-story-gold.png",
    filename: "waves-story-gold.png",
    previewBg: "green",
    aspect: "portrait",
  },
  {
    title: "Story Waves — Green",
    subtitle: "For cream & white stories (9:16)",
    src: "/Yachu-Brand-Kit/patterns/waves-story-green.png",
    filename: "waves-story-green.png",
    previewBg: "cream",
    aspect: "portrait",
  },
];

const BUTTON_ASSETS: AssetItem[] = [
  {
    title: "Order Now Button",
    src: "/Yachu-Brand-Kit/buttons/button-order-now.png",
    filename: "button-order-now.png",
    previewBg: "green",
    aspect: "wide",
  },
  {
    title: "Shop Now Button",
    src: "/Yachu-Brand-Kit/buttons/button-shop-now.png",
    filename: "button-shop-now.png",
    previewBg: "cream",
    aspect: "wide",
  },
  {
    title: "Call Now Button",
    src: "/Yachu-Brand-Kit/buttons/button-call-now.png",
    filename: "button-call-now.png",
    previewBg: "white",
    aspect: "wide",
  },
];

const PODIUM_AND_PRODUCT_ASSETS: AssetItem[] = [
  {
    title: "Yachu Bottle Cutout",
    subtitle: "Transparent PNG product shot",
    src: "/Yachu-Brand-Kit/product/yachu-bottle.png",
    filename: "yachu-bottle.png",
    previewBg: "cream",
    aspect: "square",
  },
  {
    title: "Wood & Leaves Podium",
    subtitle: "Natural wood plinth with leaves",
    src: "/Yachu-Brand-Kit/podiums/podium-wood-leaves.png",
    filename: "podium-wood-leaves.png",
    previewBg: "green",
    aspect: "square",
  },
  {
    title: "Marble Podium",
    subtitle: "Clean light stone plinth",
    src: "/Yachu-Brand-Kit/podiums/podium-marble.png",
    filename: "podium-marble.png",
    previewBg: "cream",
    aspect: "square",
  },
];

const SOCIAL_TEMPLATE_ASSETS: AssetItem[] = [
  {
    title: "Story — Green",
    src: "/Yachu-Brand-Kit/social-templates/story-green.png",
    filename: "story-green.png",
    previewBg: "cream",
    aspect: "portrait",
  },
  {
    title: "Story — Cream",
    src: "/Yachu-Brand-Kit/social-templates/story-cream.png",
    filename: "story-cream.png",
    previewBg: "white",
    aspect: "portrait",
  },
  {
    title: "Post — Green",
    src: "/Yachu-Brand-Kit/social-templates/post-green.png",
    filename: "post-green.png",
    previewBg: "cream",
    aspect: "square",
  },
  {
    title: "Post — Cream",
    src: "/Yachu-Brand-Kit/social-templates/post-cream.png",
    filename: "post-cream.png",
    previewBg: "white",
    aspect: "square",
  },
  {
    title: "Post — Pure White",
    src: "/Yachu-Brand-Kit/social-templates/post-white-pure.png",
    filename: "post-white-pure.png",
    previewBg: "cream",
    aspect: "square",
  },
  {
    title: "Post — Why Yachu",
    src: "/Yachu-Brand-Kit/social-templates/post-white-why.png",
    filename: "post-white-why.png",
    previewBg: "cream",
    aspect: "square",
  },
  {
    title: "Post — Your Ritual",
    src: "/Yachu-Brand-Kit/social-templates/post-white-ritual.png",
    filename: "post-white-ritual.png",
    previewBg: "cream",
    aspect: "square",
  },
];

const REEL_OVERLAY_ASSETS: AssetItem[] = [
  {
    title: "End Card (1080 × 1920)",
    subtitle: "Full green end card",
    src: "/Yachu-Brand-Kit/reel/end-card-1080x1920.png",
    filename: "end-card-1080x1920.png",
    previewBg: "cream",
    aspect: "portrait",
  },
  {
    title: "End Card Overlay (Transparent)",
    subtitle: "Overlay onto footage",
    src: "/Yachu-Brand-Kit/reel/end-card-overlay-transparent-1080x1920.png",
    filename: "end-card-overlay-transparent-1080x1920.png",
    previewBg: "green",
    aspect: "portrait",
  },
  {
    title: "Safe-Zone Overlay (1080 × 1920)",
    subtitle: "Toggle off before export",
    src: "/Yachu-Brand-Kit/reel/safe-zone-overlay-1080x1920.png",
    filename: "safe-zone-overlay-1080x1920.png",
    previewBg: "green",
    aspect: "portrait",
  },
  {
    title: "Caption Pill — White",
    subtitle: "For bright footage",
    src: "/Yachu-Brand-Kit/reel/banner-caption-white.png",
    filename: "banner-caption-white.png",
    previewBg: "green",
    aspect: "wide",
  },
  {
    title: "Caption Pill — Green",
    subtitle: "For dark or warm footage",
    src: "/Yachu-Brand-Kit/reel/banner-caption-green.png",
    filename: "banner-caption-green.png",
    previewBg: "cream",
    aspect: "wide",
  },
];

const BANNER_ASSETS: AssetItem[] = [
  {
    title: "Standard Banner — Green",
    src: "/Yachu-Brand-Kit/reel/banner-green-standard.png",
    filename: "banner-green-standard.png",
    previewBg: "cream",
    aspect: "wide",
  },
  {
    title: "Franchise Banner — Green",
    src: "/Yachu-Brand-Kit/reel/banner-green-franchise.png",
    filename: "banner-green-franchise.png",
    previewBg: "cream",
    aspect: "wide",
  },
  {
    title: "Standard Banner — Cream",
    src: "/Yachu-Brand-Kit/reel/banner-cream-standard.png",
    filename: "banner-cream-standard.png",
    previewBg: "green",
    aspect: "wide",
  },
  {
    title: "Franchise Banner — Cream",
    src: "/Yachu-Brand-Kit/reel/banner-cream-franchise.png",
    filename: "banner-cream-franchise.png",
    previewBg: "green",
    aspect: "wide",
  },
  {
    title: "Footer Banner — Standard",
    src: "/Yachu-Brand-Kit/reel/banner-footer-standard.png",
    filename: "banner-footer-standard.png",
    previewBg: "cream",
    aspect: "wide",
  },
  {
    title: "Footer Banner — Franchise",
    src: "/Yachu-Brand-Kit/reel/banner-footer-franchise.png",
    filename: "banner-footer-franchise.png",
    previewBg: "cream",
    aspect: "wide",
  },
];

function DownloadableAssetCard({
  item,
  downloadable = true,
}: {
  item: AssetItem;
  downloadable?: boolean;
}) {
  const bgClass =
    item.previewBg === "green"
      ? "bg-[#143614]"
      : item.previewBg === "white"
        ? "bg-white"
        : "bg-[#FCF8EE]";

  const aspectClass =
    item.aspect === "portrait"
      ? "aspect-[9/16]"
      : item.aspect === "video"
        ? "aspect-video"
        : item.aspect === "wide"
          ? "aspect-[16/7]"
          : "aspect-square";

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#143614]/12 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden ${
          downloadable ? "border-b border-[#143614]/10 p-4" : ""
        } ${bgClass} ${aspectClass}`}
      >
        <Image
          src={item.src}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className={downloadable ? "object-contain p-3" : "object-contain"}
        />
      </div>
      {downloadable ? (
        <div className="flex items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-[#143614]">
              {item.title}
            </div>
            {item.subtitle && (
              <div className="truncate text-xs text-[#143614]/60">
                {item.subtitle}
              </div>
            )}
          </div>
          <a
            href={item.src}
            download={item.filename}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#143614] px-3.5 py-1.5 text-xs font-medium text-[#FCF8EE] transition-colors hover:bg-[#143614]/90"
          >
            <Download className="h-3.5 w-3.5" />
            Download
          </a>
        </div>
      ) : (
        <div className="px-4 py-3">
          <div className="truncate text-sm font-semibold text-[#143614]">
            {item.title}
          </div>
          {item.subtitle && (
            <div className="truncate text-xs text-[#143614]/60">
              {item.subtitle}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function CopyChip({
  label,
  value,
  darkText,
}: ColorCode & { darkText?: boolean }) {
  const [copied, setCopied] = useState(false);

  const copyValue =
    value === "#FBEAB0 → #D2AA4C"
      ? "linear-gradient(135deg, #FBEAB0, #D2AA4C)"
      : value;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      toast.success(`Copied ${copyValue}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label} ${copyValue}`}
      className={`group flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 -mx-2.5 text-left transition-colors ${
        darkText
          ? "text-[#143614] hover:bg-[#143614]/8"
          : "text-[#FCF8EE] hover:bg-white/10"
      }`}
    >
      <span className="text-sm font-normal tracking-normal">
        <span className={darkText ? "text-[#143614]/80" : "text-[#FCF8EE]/80"}>
          {label}{" "}
        </span>
        <span className="font-medium">{value}</span>
      </span>
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md opacity-70 transition-opacity group-hover:opacity-100 ${
          darkText ? "text-[#143614]" : "text-[#FCF8EE]"
        }`}
      >
        {copied ? (
          <Check
            className={`h-3.5 w-3.5 ${
              darkText ? "text-emerald-700" : "text-[#E9C766]"
            }`}
          />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </span>
    </button>
  );
}

export default function GuidelinesClient() {
  return (
    <div className="bg-[#FCF8EE] text-[#143614]">
      {/* Hero */}
      <section className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden border-b border-[#143614]/10 bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border border-[#143614]/10 bg-white p-3 shadow-sm">
            <Image
              src="/yachu-logo.svg"
              alt="Yachu Hair Oil Brand Mark"
              width={80}
              height={80}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <p className="font-script text-2xl text-[#C09536]">
            Rooted in nature. Made in Nepal.
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#143614] sm:text-5xl md:text-6xl">
            Yachu Brand Guidelines
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#143614]/75 md:text-lg">
            Hair oil made in Nepal with 33 natural ingredients — brought
            together in one gentle ritual for hair and scalp.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="/Yachu-Brand-Kit/Yachu Brand Guidelines.pdf"
              download="Yachu Brand Guidelines.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-[#143614] px-5 py-2.5 text-sm font-medium text-[#FCF8EE] transition-colors hover:bg-[#143614]/90"
            >
              <FileText className="h-4 w-4 text-[#E9C766]" />
              Download Brand Guidelines PDF
            </a>
            <a
              href="#brand-kit"
              className="inline-flex items-center gap-2 rounded-full border border-[#143614]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#143614] transition-colors hover:border-[#C09536]"
            >
              <Download className="h-4 w-4" />
              Browse Brand Kit Assets
            </a>
          </div>

          <nav
            aria-label="Guidelines sections"
            className="mt-8 flex flex-wrap justify-center gap-2"
          >
            {QUICK_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-[#143614]/15 bg-white px-4 py-2 text-xs font-medium text-[#143614] transition-colors hover:border-[#C09536] hover:bg-[#143614] hover:text-[#FCF8EE] sm:text-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Brand Mark & Usage */}
      <section
        id="mark"
        className="border-b border-[#143614]/10 py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Our mark"
            title="Logo, clear space & rules"
            description="Leaves, a drop of oil and an open hand. Nature, care and craft in a single sign. Use it on cream or on brand green, always as supplied."
          />

          <div className="mx-auto flex max-w-md flex-col items-center justify-center rounded-3xl border border-[#143614]/10 bg-white p-10 shadow-sm">
            <Image
              src="/Yachu-Brand-Kit/logo/yachu-logo.png"
              alt="Yachu Hair Oil Logo"
              width={160}
              height={160}
              className="h-36 w-36 object-contain"
            />
            <a
              href="/Yachu-Brand-Kit/logo/yachu-logo.png"
              download="yachu-logo.png"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#143614] px-5 py-2 text-xs font-medium text-[#FCF8EE] transition-colors hover:bg-[#143614]/90 sm:text-sm"
            >
              <Download className="h-4 w-4" />
              Download Logo
            </a>
          </div>

          {/* Space and size */}
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div className="rounded-3xl border border-[#143614]/10 bg-white p-7 md:p-8">
              <h3 className="font-display text-2xl font-bold text-[#143614]">
                Space and size
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#143614]/75 md:text-base">
                Keep clear space of{" "}
                <strong className="text-[#143614]">x</strong> on every side,
                where <strong className="text-[#143614]">x</strong> is the
                height of the <strong>Y</strong> in the wordmark.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#FCF8EE] p-5">
                  <div className="font-display text-3xl font-bold text-[#143614]">
                    25 mm
                  </div>
                  <div className="mt-1 text-xs text-[#143614]/65">
                    Smallest print width
                  </div>
                </div>
                <div className="rounded-2xl bg-[#FCF8EE] p-5">
                  <div className="font-display text-3xl font-bold text-[#143614]">
                    120 px
                  </div>
                  <div className="mt-1 text-xs text-[#143614]/65">
                    Smallest screen width
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#143614]/10 bg-white p-7 md:p-8">
              <h3 className="font-display text-2xl font-bold text-[#143614]">
                Keep it simple
              </h3>
              <p className="mt-2 text-sm text-[#143614]/75">
                Place the logo on cream, white or brand green, with nothing
                competing around it.
              </p>
              <ul className="mt-5 space-y-2.5">
                {LOGO_DONTS.map((rule) => (
                  <li
                    key={rule}
                    className="flex items-center gap-2.5 rounded-xl bg-[#FCF8EE] px-4 py-2.5 text-sm font-medium text-[#143614]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100 text-xs font-bold text-red-700">
                      ✕
                    </span>
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Colors */}
      <section
        id="colors"
        className="border-b border-[#143614]/10 bg-[#FCF8EE] py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Color palette"
            title="Three colours, from nature"
            description="Click any colour code to copy it to your clipboard."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {BRAND_COLORS.map((color) => (
              <div
                key={color.name}
                style={color.swatchStyle}
                className={`flex min-h-[360px] flex-col justify-between rounded-2xl p-8 ${
                  color.darkText ? "text-[#143614]" : "text-[#FCF8EE]"
                } ${color.border ? "border border-[#143614]/15" : ""}`}
              >
                <div>
                  <h3 className="font-display text-3xl font-normal">
                    {color.name}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      color.darkText ? "text-[#143614]/85" : "text-[#FCF8EE]/90"
                    }`}
                  >
                    {color.description}
                  </p>
                </div>

                <div className="mt-10 space-y-1">
                  {color.codes.map((code) => (
                    <CopyChip
                      key={`${color.name}-${code.label}`}
                      label={code.label}
                      value={code.value}
                      darkText={color.darkText}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 60 / 30 / 10 Balance */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[
              {
                name: "White",
                description:
                  "Neutral. Clean canvas for pure white posts and high-contrast text on green.",
                bgClass: "bg-white text-[#143614] border border-[#143614]/15",
                darkText: true,
                codes: [
                  { label: "HEX", value: "#FFFFFF" },
                  { label: "RGB", value: "255 255 255" },
                  { label: "CMYK", value: "0 0 0 0" },
                ],
              },
              {
                name: "Black",
                description:
                  "Neutral. Used sparingly for contrast, shadows, and deep neutral accents.",
                bgClass: "bg-[#000000] text-[#FCF8EE]",
                darkText: false,
                codes: [
                  { label: "HEX", value: "#000000" },
                  { label: "RGB", value: "0 0 0" },
                  { label: "CMYK", value: "0 0 0 100" },
                ],
              },
            ].map((color) => (
              <div
                key={color.name}
                className={`flex flex-col justify-between rounded-2xl p-8 ${color.bgClass}`}
              >
                <div>
                  <h3 className="font-display text-3xl font-normal">
                    {color.name}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      color.darkText ? "text-[#143614]/85" : "text-[#FCF8EE]/90"
                    }`}
                  >
                    {color.description}
                  </p>
                </div>

                <div className="mt-8 space-y-1">
                  {color.codes.map((code) => (
                    <CopyChip
                      key={`${color.name}-${code.label}`}
                      label={code.label}
                      value={code.value}
                      darkText={color.darkText}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-[#143614]/10 bg-white p-7 md:p-9">
            <h3 className="font-display text-2xl font-bold text-[#143614]">
              Color Balance (60 / 30 / 10)
            </h3>
            <div className="mt-4 flex h-12 w-full overflow-hidden rounded-2xl border border-[#143614]/15 text-xs font-semibold sm:text-sm">
              <div className="flex w-[60%] items-center bg-[#FCF8EE] px-4 text-[#143614]">
                Cream 60%
              </div>
              <div className="flex w-[30%] items-center bg-[#143614] px-4 text-[#FCF8EE]">
                Green 30%
              </div>
              <div
                className="flex w-[10%] items-center justify-center px-2 text-[#143614]"
                style={{
                  background:
                    "linear-gradient(135deg, #FBEAB0 0%, #D2AA4C 100%)",
                }}
              >
                Gold 10%
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-[#143614] p-6 text-[#FCF8EE]">
                <div className="font-display text-2xl font-bold text-[#E9C766]">
                  Yachu Hair Oil
                </div>
                <p className="mt-2 text-sm text-[#FCF8EE]/85">
                  Bright gold (<span className="font-mono">#E9C766</span>) and
                  white on green work at any size.
                </p>
              </div>
              <div className="rounded-2xl border border-[#143614]/10 bg-white p-6 text-[#143614]">
                <div className="font-display text-2xl font-bold text-[#C09536]">
                  Crafted in Nepal
                </div>
                <p className="mt-2 text-sm text-[#143614]/80">
                  Gold on cream is for large type only. Small text on cream is
                  green.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section
        id="typography"
        className="border-b border-[#143614]/10 py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Two typefaces"
            title="Typography & Scale"
            description="Sentence case, normal tracking. Never all caps."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#143614]/10 bg-white p-8">
              <div className="font-display text-6xl font-bold text-[#143614]">
                Aa
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#143614]">
                Playfair Display
              </h3>
              <p className="mt-1 text-sm text-[#143614]/70">
                Headlines and quiet, elegant moments.
              </p>
            </div>
            <div className="rounded-3xl border border-[#143614]/10 bg-white p-8">
              <div className="font-sans text-6xl font-bold text-[#143614]">
                Aa
              </div>
              <h3 className="mt-4 font-sans text-2xl font-bold text-[#143614]">
                Inter
              </h3>
              <p className="mt-1 text-sm text-[#143614]/70">
                Body text, labels and buttons.
              </p>
            </div>
          </div>

          <div className="mt-8 divide-y divide-[#143614]/10 rounded-3xl border border-[#143614]/10 bg-white px-6 sm:px-8">
            {TYPE_SCALE.map((row) => (
              <div
                key={row.role}
                className="grid items-baseline gap-3 py-5 md:grid-cols-[200px_1fr]"
              >
                <div className="text-xs font-medium text-[#143614]/60">
                  {row.role} · {row.spec}
                </div>
                <div className={row.className}>{row.sample}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice & Tone */}
      <section
        id="voice"
        className="bg-[#143614] py-16 text-[#FCF8EE] md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            tone="light"
            eyebrow="How we speak"
            title="Brand Voice & Tone"
          />

          <div className="grid gap-6 md:grid-cols-3">
            {VOICE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#E9C766]/20 bg-white/5 p-6"
              >
                <h3 className="font-display text-2xl text-[#E9C766]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#FCF8EE]/85">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-[#FCF8EE] p-6 text-[#143614]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#143614]/60">
                We say
              </span>
              <p className="mt-2 font-display text-2xl font-medium">
                Care for your hair, the natural way.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 text-[#FCF8EE]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E9C766]">
                We avoid
              </span>
              <p className="mt-2 text-xl font-medium text-[#FCF8EE]/75 line-through">
                MIRACLE GROWTH IN 7 DAYS!!!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Imagery & Pattern */}
      <section
        id="imagery"
        className="border-b border-[#143614]/10 py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Visual language"
            title="Close, warm and alive"
            description="Fine flowing lines, like healthy hair in motion and oil as it pours."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Warm, natural light",
                desc: "Daylight warmth and golden botanical tones without harsh artificial flash.",
              },
              {
                title: "Texture you can feel",
                desc: "Close-up natural textures — leaves, seeds, oil drops, and hands.",
              },
              {
                title: "Living greens",
                desc: "True, vibrant botanical greens paired with warm cream surfaces.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-[#143614]/10 bg-white p-6"
              >
                <h3 className="font-display text-xl font-bold text-[#143614]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#143614]/75">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#143614]/10 bg-[#FCF8EE] p-8 text-center">
              <div className="font-display text-2xl text-[#143614]">
                On cream
              </div>
              <p className="mt-2 text-sm text-[#143614]/70">
                Gold lines, top and bottom, fading at the edges.
              </p>
            </div>
            <div className="rounded-3xl bg-[#143614] p-8 text-center text-[#FCF8EE]">
              <div className="font-display text-2xl text-[#FCF8EE]">
                On green
              </div>
              <p className="mt-2 text-sm text-[#FCF8EE]/80">
                Light gold lines. Never behind body text.
              </p>
            </div>
          </div>

          <h3 className="mt-12 mb-6 font-display text-2xl font-bold text-[#143614]">
            Downloadable Wave Patterns
          </h3>
          <div className="space-y-10">
            {[
              {
                label: "Post Waves (1:1 Square)",
                items: PATTERN_ASSETS.filter((p) => p.aspect === "square"),
                gridClass: "grid gap-5 sm:grid-cols-2 max-w-4xl",
              },
              {
                label: "Slide Waves (16:9 Widescreen)",
                items: PATTERN_ASSETS.filter((p) => p.aspect === "video"),
                gridClass: "grid gap-5 sm:grid-cols-2 max-w-4xl",
              },
              {
                label: "Story Waves (9:16 Vertical)",
                items: PATTERN_ASSETS.filter((p) => p.aspect === "portrait"),
                gridClass: "grid gap-5 sm:grid-cols-2 max-w-2xl",
              },
            ].map((group) => (
              <div key={group.label}>
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#143614]/65">
                  {group.label}
                </h4>
                <div className={group.gridClass}>
                  {group.items.map((item) => (
                    <DownloadableAssetCard key={item.src} item={item} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Kit: Buttons, Podiums & Product */}
      <section
        id="brand-kit"
        className="border-b border-[#143614]/10 bg-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Ready-to-use PNGs"
            title="Buttons, Podiums & Product"
            description="Official transparent PNGs from the Yachu Brand Kit for social posts, stories, reels, and banners."
          />

          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-xl font-bold text-[#143614]">
              Action Buttons
            </h3>
            <ButtonMakerDialog />
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {BUTTON_ASSETS.map((item) => (
              <DownloadableAssetCard
                key={item.src}
                item={item}
                downloadable={false}
              />
            ))}
          </div>

          <h3 className="mt-10 mb-4 font-display text-xl font-bold text-[#143614]">
            Product &amp; Podiums
          </h3>
          <div className="grid gap-5 sm:grid-cols-3">
            {PODIUM_AND_PRODUCT_ASSETS.map((item) => (
              <DownloadableAssetCard key={item.src} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Social Posts & Stories */}
      <section
        id="social"
        className="border-b border-[#143614]/10 bg-white py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Social layouts"
            title="Stories, Posts & Pure White"
          />

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-[#143614]/10 bg-[#FCF8EE] p-7">
              <h3 className="font-display text-2xl font-bold text-[#143614]">
                Stories
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#143614]/75">
                Label left, logo right. Headline, one line and one action
                (&ldquo;Order now&rdquo; / &ldquo;Shop now&rdquo;), with the
                bottle on its podium along the bottom.
              </p>
            </div>
            <div className="rounded-3xl border border-[#143614]/10 bg-[#FCF8EE] p-7">
              <h3 className="font-display text-2xl font-bold text-[#143614]">
                Posts
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#143614]/75">
                One clear idea per post (e.g. 33 ingredients, Made in Nepal,
                Gentle care), with the bottle on its podium and a single CTA.
              </p>
            </div>
            <div className="rounded-3xl border border-[#143614]/10 bg-[#FCF8EE] p-7">
              <h3 className="font-display text-2xl font-bold text-[#143614]">
                On pure white
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#143614]/75">
                White posts stay clean: flowing gold waves at the edges, bottle
                on its podium, and concise numbered ritual steps.
              </p>
            </div>
          </div>

          <h3 className="mt-12 mb-6 font-display text-2xl font-bold text-[#143614]">
            Social Templates
          </h3>
          <div className="space-y-10">
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#143614]/65">
                Stories (9:16 Vertical)
              </h4>
              <div className="grid max-w-2xl gap-5 sm:grid-cols-2">
                {SOCIAL_TEMPLATE_ASSETS.filter((t) => t.aspect === "portrait").map(
                  (item) => (
                    <DownloadableAssetCard
                      key={item.src}
                      item={item}
                      downloadable={false}
                    />
                  )
                )}
              </div>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#143614]/65">
                Posts (1:1 Square)
              </h4>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {SOCIAL_TEMPLATE_ASSETS.filter((t) => t.aspect === "square").map(
                  (item) => (
                    <DownloadableAssetCard
                      key={item.src}
                      item={item}
                      downloadable={false}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reel Guidelines */}
      <section
        id="reels"
        className="border-b border-[#143614]/10 py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Instagram Reels & TikTok, 9:16"
            title="Reel Guidelines"
            description="Short, calm and vertical. Made to watch with the sound off."
          />

          {/* Format specs */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { big: "9:16", sub: "1080 × 1920 px" },
              { big: "15–30", sub: "Seconds in total" },
              { big: "30 fps", sub: "Export H.264, high bitrate" },
              { big: "On", sub: "Captions, always" },
            ].map((spec) => (
              <div
                key={spec.sub}
                className="rounded-2xl border border-[#143614]/10 bg-white p-6"
              >
                <div className="font-display text-3xl font-bold text-[#143614] md:text-4xl">
                  {spec.big}
                </div>
                <div className="mt-1 text-xs text-[#143614]/70 sm:text-sm">
                  {spec.sub}
                </div>
              </div>
            ))}
          </div>

          {/* 4-beat structure */}
          <div className="mt-10 rounded-3xl border border-[#143614]/10 bg-white p-6 md:p-8">
            <h3 className="font-display text-2xl font-bold text-[#143614]">
              Structure — Four beats in every reel
            </h3>
            <p className="mt-1 text-sm text-[#143614]/70">
              Slow down rather than add more.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {REEL_BEATS.map((item) => (
                <div key={item.beat} className="flex flex-col">
                  <div className={`rounded-2xl p-5 ${item.bg}`}>
                    <div className="font-display text-xl font-bold">
                      {item.beat}
                    </div>
                    <div className="mt-2 text-xs font-medium opacity-85">
                      {item.time}
                    </div>
                  </div>
                  <p className="mt-2.5 text-sm text-[#143614]/80">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Safe Zones, Captions, Motion, End Card */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#143614]/10 bg-white p-7">
              <h3 className="font-display text-2xl font-bold text-[#143614]">
                Safe zones
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#143614]/80">
                <li>
                  <strong className="text-[#143614]">Clear area:</strong> All
                  text, banners and the logo live inside the dashed safe-zone
                  box. Switch off the safe-zone overlay before export.
                </li>
                <li>
                  <strong className="text-[#143614]">Top 250 px:</strong>{" "}
                  Account name and follow button sit here.
                </li>
                <li>
                  <strong className="text-[#143614]">Bottom 420 px:</strong>{" "}
                  Caption, music and buttons sit here.
                </li>
                <li>
                  <strong className="text-[#143614]">Sides 60 px:</strong> Keep
                  a margin so nothing feels cramped.
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-[#143614]/10 bg-white p-7">
              <h3 className="font-display text-2xl font-bold text-[#143614]">
                Captions
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#143614]/80">
                <li>
                  <strong className="text-[#143614]">One line, centred:</strong>{" "}
                  A single caption per shot. Never two lines stacked.
                </li>
                <li>
                  <strong className="text-[#143614]">
                    Playfair Display, 54 px:
                  </strong>{" "}
                  Calm and premium, not oversized.
                </li>
                <li>
                  <strong className="text-[#143614]">
                    White with a soft shadow:
                  </strong>{" "}
                  On bright footage, use green text on a white pill.
                </li>
                <li>
                  <strong className="text-[#143614]">Sentence case:</strong> No
                  all caps, no italics. At least 1.5 seconds on screen.
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-[#143614]/10 bg-white p-7">
              <h3 className="font-display text-2xl font-bold text-[#143614]">
                Motion and colour
              </h3>
              <p className="mt-1 text-sm text-[#143614]/65">
                Soft and unhurried, like oil as it pours.
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#143614]/80">
                <li>
                  <strong className="text-[#143614]">Cut on the beat:</strong>{" "}
                  Hold each shot 1.5 to 3 seconds.
                </li>
                <li>
                  <strong className="text-[#143614]">Slow push-in:</strong>{" "}
                  Scale from 100% to 105% over a shot.
                </li>
                <li>
                  <strong className="text-[#143614]">Soft fades:</strong>{" "}
                  Cross-fade 0.4 s. No spins, glitches or whips.
                </li>
                <li>
                  <strong className="text-[#143614]">
                    Warm, natural grade:
                  </strong>{" "}
                  Daylight warmth, soft contrast, true greens.
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-[#143614] p-7 text-[#FCF8EE]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E9C766]">
                <Sparkles className="h-4 w-4" />
                Last 3 to 5 seconds of every reel
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold">End card</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FCF8EE]/85">
                <li>
                  <strong className="text-[#FCF8EE]">Logo on top:</strong>{" "}
                  Centred, above the headline.
                </li>
                <li>
                  <strong className="text-[#FCF8EE]">
                    One line and one action:
                  </strong>{" "}
                  Headline, a short line, then &ldquo;Shop now&rdquo;.
                </li>
                <li>
                  <strong className="text-[#FCF8EE]">
                    Bottle on its podium:
                  </strong>{" "}
                  Standing on the bottom edge, waves behind.
                </li>
              </ul>
            </div>
          </div>

          <h3 className="mt-12 mb-6 font-display text-2xl font-bold text-[#143614]">
            Reel Overlays, End Cards &amp; Caption Pills
          </h3>
          <div className="space-y-10">
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#143614]/65">
                Overlays &amp; End Cards (9:16 Vertical)
              </h4>
              <div className="grid gap-5 sm:grid-cols-3">
                {REEL_OVERLAY_ASSETS.filter((r) => r.aspect === "portrait").map(
                  (item) => (
                    <DownloadableAssetCard
                      key={item.src}
                      item={item}
                      downloadable={false}
                    />
                  )
                )}
              </div>
            </div>
            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#143614]/65">
                Caption Pills
              </h4>
              <div className="grid max-w-4xl gap-5 sm:grid-cols-2">
                {REEL_OVERLAY_ASSETS.filter((r) => r.aspect === "wide").map(
                  (item) => (
                    <DownloadableAssetCard
                      key={item.src}
                      item={item}
                      downloadable={false}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banners */}
      <section id="banners" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Promotional & outlet strips"
            title="Franchise Banners"
            description="Logo left, phone number centred, bottle on the right."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#143614]/10 bg-[#FCF8EE] p-7">
              <h3 className="font-display text-xl font-bold text-[#143614]">
                Bottom banners (Reels)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#143614]/75">
                Place just above Instagram&apos;s bottom safe zone. Show one
                banner at a time with Call or WhatsApp details.
              </p>
            </div>
            <div className="rounded-3xl border border-[#143614]/10 bg-[#FCF8EE] p-7">
              <h3 className="font-display text-xl font-bold text-[#143614]">
                Franchise banners
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#143614]/75">
                Follow the standard banner layout (logo left, phone centred,
                bottle right), with the franchise name sitting right under the
                logo.
              </p>
            </div>
          </div>

          <div className="mt-12 mb-5 flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-2xl font-bold text-[#143614]">
              Downloadable Banners
            </h3>
            <BannerMakerDialog />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {BANNER_ASSETS.map((item) => (
              <DownloadableAssetCard key={item.src} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
