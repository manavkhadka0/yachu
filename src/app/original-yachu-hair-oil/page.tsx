import { pageMetadata } from "@/lib/seo";
import { SeoLandingPage } from "@/components/seo/seo-landing-page";

export const metadata = pageMetadata(
  "How to Spot Original Yachu Hair Oil (and Avoid Fakes)",
  "Buying Yachu on Daraz or from a shop? How to check your bottle is original, where to buy safely, and what to do if you got a fake.",
  "/original-yachu-hair-oil"
);

export default function OriginalYachuPage() {
  return (
    <SeoLandingPage
      h1="How to Spot Original Yachu Hair Oil"
      opening="To be 100% sure you are getting original Yachu Hair Oil, order directly from our official website, WhatsApp (+977 9709066929), or verified Yachu outlets. Here is how to check your bottle and avoid fake copies."
      whatsappText="Hi, I want to verify or order original Yachu Hair Oil"
      images={[
        {
          src: "/yachu-hair-oil-bottle.png",
          alt: "Original Yachu Hair Oil bottle",
          caption: "Check the seal, label print quality, and batch details",
        },
        {
          src: "/hairfall-bottle.png",
          alt: "Authentic Yachu Hair Oil packaging",
          caption: "Authentic Yachu packaging",
        },
      ]}
      sections={[
        {
          heading: "Checklist to Spot an Original Bottle",
          paragraphs: [
            "Counterfeit bottles often have blurry printing, weak caps, or an unusually chemical smell. Always check:",
          ],
          bullets: [
            "Crisp, clear label print with no spelling errors.",
            "Intact tamper-evident seal on the cap.",
            "Natural herbal aroma—not overpowering synthetic perfume.",
            "Consistent official pricing: Rs. 2,500 for Yachu Hair Oil and Rs. 990 for Sachet Oil (90 ml) — be wary of suspiciously cheap listings.",
          ],
        },
        {
          heading: "Where to Buy Safely",
          paragraphs: [
            "Order directly via WhatsApp (+977 9709066929), our official website, or our listed outlets in Nepal. If you suspect you received a fake bottle from a third-party seller, send us a photo on WhatsApp so we can help verify it.",
          ],
        },
      ]}
      faqs={[
        {
          question: "How can I verify my Yachu Hair Oil is original?",
          answer:
            "Check the tamper-evident seal, label print clarity, and natural herbal scent. You can also send a photo of your bottle to +977 9709066929 on WhatsApp.",
        },
        {
          question: "Is Yachu Hair Oil sold on Daraz?",
          answer:
            "Be cautious of unauthorized third-party sellers. For guaranteed authenticity, order directly from yachunepal.com, WhatsApp, or our official outlets.",
        },
        {
          question: "What if I got a fake bottle?",
          answer:
            "Stop using it immediately, request a refund from the seller, and message us on WhatsApp with the seller details.",
        },
        {
          question: "What is the official price of Yachu Hair Oil?",
          answer:
            "The official price is Rs. 2,500 for Yachu Hair Oil and Rs. 990 for Sachet Oil (90 ml).",
        },
      ]}
      internalLinks={[
        { href: "/products", label: "Shop Official Yachu Hair Oil" },
        { href: "/locations", label: "Official Outlets in Nepal" },
        { href: "/how-to-order", label: "How to Order Safely" },
        { href: "/reviews", label: "Customer Reviews" },
      ]}
    />
  );
}
