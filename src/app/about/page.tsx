import { pageMetadata } from "@/lib/seo";
import { Metadata } from 'next';
import AboutPage from "./about-page";

export const metadata: Metadata = pageMetadata(
  "About Yachu: Three Generations of a Nepali Hair Oil",
  "How a family recipe of 33 herbs became Yachu Hair Oil. Our story, who makes it, and where it's made in Nepal.",
  "/about",
);

export default function Page() {
  return <AboutPage />;
}