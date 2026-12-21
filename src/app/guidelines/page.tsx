import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import GuidelinesClient from "./guidelines-client";

export const metadata: Metadata = pageMetadata(
  "Yachu Brand Guidelines | Colors, Logo, Typography & Reels",
  "Official Yachu Hair Oil brand guidelines covering our mark, copyable brand color codes (Green, Gold, Cream), typography, voice, social layouts, and reel specifications.",
  "/guidelines"
);

export default function GuidelinesPage() {
  return <GuidelinesClient />;
}

