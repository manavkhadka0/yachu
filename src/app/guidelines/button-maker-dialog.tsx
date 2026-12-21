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

const SCALE = 3;

function drawButton(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, textRaw: string) {
  const label = textRaw.trim() || "Your text";
  const fontFamily =
    typeof window !== "undefined"
      ? getComputedStyle(document.body).fontFamily || "Inter, system-ui, sans-serif"
      : "Inter, system-ui, sans-serif";
  const font = `600 44px ${fontFamily}`;

  ctx.font = font;
  const w = Math.max(360, Math.ceil(ctx.measureText(label).width) + 140);
  const W = w + 60;

  canvas.width = W * SCALE;
  canvas.height = 150 * SCALE;
  canvas.setAttribute("aria-label", label);

  ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
  ctx.clearRect(0, 0, W, 150);

  const grad = ctx.createLinearGradient(30, 25, 30 + w, 130);
  grad.addColorStop(0, "#f9e6a6");
  grad.addColorStop(0.5, "#e9c86f");
  grad.addColorStop(1, "#d4ac4e");

  ctx.save();
  ctx.shadowColor = "rgba(212, 172, 78, 0.35)";
  ctx.shadowBlur = 24 * SCALE;
  ctx.shadowOffsetY = 8 * SCALE;
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(30, 25, w, 105, 53);
  ctx.fill();
  ctx.restore();

  ctx.font = font;
  ctx.fillStyle = "#143514";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, W / 2, 79);
}

export default function ButtonMakerDialog() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("Call now");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      drawButton(ctx, canvas, text);
    }
  }, [text]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    requestAnimationFrame(() => {
      if (!cancelled) render();
    });
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) render();
      });
    }
    return () => {
      cancelled = true;
    };
  }, [open, render]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const label = text.trim() || "Your text";
    const slug =
      label
        .toLowerCase()
        .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
        .replace(/^-|-$/g, "") || "custom";
    const filename = `button-${slug}.png`;

    canvas.toBlob((blob) => {
      if (!blob) {
        toast.error("Could not generate PNG.");
        return;
      }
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
          Open Editable Button Maker
        </button>
      </DialogTrigger>

      <DialogContent className="border-[#143614]/15 bg-[#FCF8EE] text-[#143614] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-[#143614]">
            Yachu Button Maker
          </DialogTitle>
          <DialogDescription className="text-[#143614]/70">
            Enter custom button text (up to 30 characters) and download a
            transparent, high-resolution gold pill PNG.
          </DialogDescription>
        </DialogHeader>

        <div>
          <label
            htmlFor="button-label"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#143614]/75"
          >
            Button text
          </label>
          <input
            id="button-label"
            type="text"
            maxLength={30}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Call now"
            className="w-full rounded-xl border border-[#143614]/20 bg-white px-3.5 py-2.5 text-sm text-[#143614] outline-none focus:border-[#143614] placeholder:text-[#143614]/40"
          />
        </div>

        <div className="rounded-2xl border border-[#143614]/12 bg-white p-5">
          <div className="flex min-h-[120px] items-center justify-center overflow-hidden rounded-xl bg-[repeating-conic-gradient(#ece8dc_0_25%,#ffffff_0_50%)] bg-[length:20px_20px] p-4">
            <canvas
              ref={canvasRef}
              role="img"
              aria-label={text.trim() || "Your text"}
              className="block h-auto max-w-full"
            />
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#143614] px-5 py-2 text-xs font-medium text-[#FCF8EE] transition-colors hover:bg-[#143614]/90 sm:text-sm"
            >
              <Download className="h-4 w-4 text-[#E9C766]" />
              Download PNG
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

