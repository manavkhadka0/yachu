"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type BannerKind = "cream" | "green" | "footer";

const BANNER_KINDS: { kind: BannerKind; title: string; height: number }[] = [
  { kind: "cream", title: "Cream banner", height: 300 },
  { kind: "green", title: "Green banner", height: 300 },
  { kind: "footer", title: "Footer banner", height: 520 },
];

const ASSET_URLS = {
  logo: "/Yachu-Brand-Kit/logo/yachu-logo.png",
  bottle: "/Yachu-Brand-Kit/product/yachu-bottle.png",
  podium: "/Yachu-Brand-Kit/podiums/podium-wood-leaves.png",
  wave: "/Yachu-Brand-Kit/reel/banner-wave.png",
};

const SCALE = 2;

function stripCountryCode(raw: string) {
  return raw
    .trim()
    .replace(/^(\+|00)\s*977[\s-]*/, "")
    .replace(/^977[\s-]*(?=9\d{9}$)/, "");
}

function formatPhone(raw: string) {
  const v = stripCountryCode(raw);
  const d = v.replace(/[\s\-()]/g, "");
  if (/^9\d{9}$/.test(d)) {
    return `+977 ${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}`;
  }
  return `+977 ${v || "98XX XXX XXX"}`;
}

function drawCenteredText(
  ctx: CanvasRenderingContext2D,
  label: string,
  x: number,
  y: number,
  startSize: number,
  weight: number,
  color: string,
  maxWidth: number
) {
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  let size = startSize;
  do {
    ctx.font = `${weight} ${size}px Inter, system-ui, sans-serif`;
  } while (ctx.measureText(label).width > maxWidth && --size > 8);
  ctx.fillText(label, x, y);
}

interface LoadedAssets {
  logo: HTMLImageElement;
  bottle: HTMLImageElement;
  podium: HTMLImageElement;
  wave: HTMLImageElement;
}

function drawBanner(
  ctx: CanvasRenderingContext2D,
  kind: BannerKind,
  assets: LoadedAssets,
  phoneRaw: string,
  franchiseRaw: string
) {
  const f = franchiseRaw.trim();
  const isFooter = kind === "footer";
  const isDark = kind !== "cream";

  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  ctx.clearRect(0, 0, 1080, 520);

  if (isFooter) {
    const grad = ctx.createLinearGradient(0, 0, 0, 520);
    grad.addColorStop(0, "rgba(20,53,20,0)");
    grad.addColorStop(0.38, "rgba(20,53,20,0.8)");
    grad.addColorStop(0.69, "#143514");
    grad.addColorStop(1, "#143514");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 520);
    ctx.drawImage(assets.wave, 0, 408, 1080, 112);
    ctx.drawImage(assets.podium, 728, 354, 378, 158);
    ctx.drawImage(assets.bottle, 821, 172, 157, 261);
  } else {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.18)";
    ctx.shadowBlur = 24 * SCALE;
    ctx.shadowOffsetY = 8 * SCALE;
    ctx.fillStyle = isDark ? "#143514" : "#fcf8ed";
    ctx.beginPath();
    ctx.roundRect(60, 110, 960, 170, 36);
    ctx.fill();
    ctx.restore();

    if (!isDark) {
      ctx.strokeStyle = "#d4a84b";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.drawImage(assets.bottle, 831, 21, 148, 246);
  }

  const gold = isDark ? "#ecc765" : "#9a7425";
  const [x, y, w, h] = isFooter
    ? f
      ? [72, 207, 62, 96]
      : [60, 211, 85, 131]
    : f
      ? [110, 125, 64, 99]
      : [95, 131, 85, 131];

  ctx.drawImage(assets.logo, x, y, w, h);

  if (f) {
    drawCenteredText(
      ctx,
      f,
      isFooter ? 106 : 145,
      isFooter ? 321 : 242,
      23,
      600,
      gold,
      isFooter ? 165 : 160
    );
  }

  drawCenteredText(
    ctx,
    "Call or WhatsApp",
    isFooter ? 450 : 512,
    isFooter ? 243 : 164,
    isFooter ? 29 : 27,
    400,
    gold,
    500
  );

  drawCenteredText(
    ctx,
    formatPhone(phoneRaw),
    isFooter ? 477 : 512,
    isFooter ? 304 : 219,
    isFooter ? 58 : 52,
    600,
    isDark ? "#ffffff" : "#143514",
    isFooter ? 570 : 540
  );
}

export default function BannerMakerDialog() {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [franchise, setFranchise] = useState("");
  const [assetsReady, setAssetsReady] = useState(false);

  const assetsRef = useRef<LoadedAssets | null>(null);
  const canvasRefs = useRef<Record<BannerKind, HTMLCanvasElement | null>>({
    cream: null,
    green: null,
    footer: null,
  });

  const renderAll = useCallback(() => {
    const assets = assetsRef.current;
    if (!assets) return;
    for (const { kind } of BANNER_KINDS) {
      const canvas = canvasRefs.current[kind];
      const ctx = canvas?.getContext("2d");
      if (ctx) {
        drawBanner(ctx, kind, assets, phone, franchise);
      }
    }
  }, [phone, franchise]);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;
    if (assetsRef.current) {
      // Wait a tick for dialog portal canvases to mount
      requestAnimationFrame(() => {
        if (!cancelled) renderAll();
      });
      return () => {
        cancelled = true;
      };
    }

    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new window.Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });

    Promise.all([
      loadImg(ASSET_URLS.logo),
      loadImg(ASSET_URLS.bottle),
      loadImg(ASSET_URLS.podium),
      loadImg(ASSET_URLS.wave),
    ])
      .then(([logo, bottle, podium, wave]) => {
        if (cancelled) return;
        assetsRef.current = { logo, bottle, podium, wave };
        setAssetsReady(true);
        requestAnimationFrame(() => {
          if (!cancelled) renderAll();
        });
      })
      .catch(() => {
        if (!cancelled) toast.error("Failed to load banner assets");
      });

    return () => {
      cancelled = true;
    };
  }, [open, renderAll]);

  useEffect(() => {
    if (open && assetsReady) {
      renderAll();
    }
  }, [open, assetsReady, renderAll]);

  const handleDownload = (kind: BannerKind) => {
    if (!/\d/.test(stripCountryCode(phone))) {
      toast.error("Type a phone number first.");
      return;
    }

    const canvas = canvasRefs.current[kind];
    if (!canvas) return;

    canvas.toBlob((blob) => {
      if (!blob) {
        toast.error("Could not generate PNG.");
        return;
      }
      const digits = formatPhone(phone).replace(/\D/g, "");
      const filename = `yachu-${kind}-${digits}.png`;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
      toast.success(`Saved ${filename}`);
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#143614] px-5 py-2.5 text-sm font-medium text-[#FCF8EE] shadow-sm transition-colors hover:bg-[#143614]/90"
        >
          <SlidersHorizontal className="h-4 w-4 text-[#E9C766]" />
          Open Editable Banner Maker
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto border-[#143614]/15 bg-[#FCF8EE] text-[#143614] sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-[#143614]">
            Yachu Banner Maker
          </DialogTitle>
          <DialogDescription className="text-[#143614]/70">
            Enter your phone number and an optional franchise name to generate
            and download Cream, Green, or Footer PNG banners.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="banner-phone"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#143614]/75"
            >
              Phone number
            </label>
            <div className="flex items-center overflow-hidden rounded-xl border border-[#143614]/20 bg-white focus-within:border-[#143614]">
              <span className="border-r border-[#143614]/10 bg-[#FCF8EE] px-3 py-2.5 text-sm font-semibold text-[#143614]">
                +977
              </span>
              <input
                id="banner-phone"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98XXXXXXXX"
                className="w-full bg-white px-3 py-2.5 text-sm text-[#143614] outline-none placeholder:text-[#143614]/40"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="banner-franchise"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#143614]/75"
            >
              Franchise name (optional)
            </label>
            <input
              id="banner-franchise"
              type="text"
              maxLength={30}
              value={franchise}
              onChange={(e) => setFranchise(e.target.value)}
              placeholder="Leave empty for standard banner"
              className="w-full rounded-xl border border-[#143614]/20 bg-white px-3.5 py-2.5 text-sm text-[#143614] outline-none focus:border-[#143614] placeholder:text-[#143614]/40"
            />
          </div>
        </div>

        <div className="mt-2 space-y-6">
          {BANNER_KINDS.map(({ kind, title, height }) => (
            <div
              key={kind}
              className="rounded-2xl border border-[#143614]/12 bg-white p-4 shadow-xs"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-[#143614]">
                  {title}
                </h3>
                <button
                  type="button"
                  disabled={!assetsReady}
                  onClick={() => handleDownload(kind)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#143614] px-4 py-1.5 text-xs font-medium text-[#FCF8EE] transition-colors hover:bg-[#143614]/90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5 text-[#E9C766]" />
                  Download PNG
                </button>
              </div>
              <canvas
                ref={(el) => {
                  canvasRefs.current[kind] = el;
                }}
                width={1080 * SCALE}
                height={height * SCALE}
                role="img"
                aria-label={`${title} preview`}
                className="block h-auto w-full rounded-xl border border-[#143614]/10 bg-[repeating-conic-gradient(#ece8dc_0_25%,#ffffff_0_50%)] bg-[length:20px_20px]"
              />
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}

