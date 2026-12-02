import { pageMetadata } from "@/lib/seo";
import { SeoLandingPage } from "@/components/seo/seo-landing-page";

export const metadata = pageMetadata(
  "Hair Oil Price in Nepal 2026: Popular Brands Compared",
  "Prices of popular hair oils in Nepal in 2026, including Yachu, Hair Camp, Ultimate and others, with size, price per ml and what each is for.",
  "/hair-oil-price-in-nepal"
);

export default function HairOilPricePage() {
  return (
    <SeoLandingPage
      h1="Hair Oil Price in Nepal 2026"
      opening="Herbal hair oils in Nepal typically range from Rs. 300 to Rs. 1,500 per 100ml depending on ingredients and sourcing. Yachu Hair Oil costs Rs. 799 for 100ml (about Rs. 7.99 per ml) and blends 33 Nepali herbs."
      whatsappText="Hi, I want to check Yachu Hair Oil price and combos"
      images={[
        {
          src: "/yachu-hair-oil-bottle.png",
          alt: "Yachu Hair Oil 100ml bottle",
          caption: "Yachu Hair Oil 100ml — Rs. 799",
        },
        {
          src: "/hairfall-bottle.png",
          alt: "Yachu Hair Oil combo pack",
          caption: "Available in single bottles and value combos",
        },
      ]}
      sections={[
        {
          heading: "Popular Hair Oil Prices in Nepal (2026)",
          paragraphs: [
            "When comparing hair oils, look at bottle size, price per ml, and whether the base is mineral oil or pure herbal infusion:",
          ],
          bullets: [
            "Yachu Hair Oil (100ml): Rs. 799 (~Rs. 7.99/ml) — 33 Nepali herbs for hair fall, dryness, and scalp care.",
            "Hair Camp Oil (100ml): ~Rs. 850–1,000 — herbal blend for hair fall and conditioning.",
            "Ultimate Hair Oil (100ml): ~Rs. 750–950 — general nourishment and shine.",
            "Commercial mineral-oil brands (100ml): Rs. 150–350 — mostly fragrance and light coating.",
          ],
        },
        {
          heading: "Delivery Charges & Combo Savings",
          paragraphs: [
            "Yachu offers flat delivery of Rs. 100 inside Kathmandu Valley and Rs. 150 outside the valley, with Cash on Delivery available across Nepal.",
          ],
        },
      ]}
      faqs={[
        {
          question: "What is the price of Yachu Hair Oil in Nepal?",
          answer:
            "A 100ml bottle of Yachu Hair Oil is Rs. 799. Delivery is Rs. 100 inside Kathmandu Valley and Rs. 150 outside.",
        },
        {
          question: "Why do herbal hair oils cost more than regular oils?",
          answer:
            "Pure herbal oils infuse dozens of dried roots, leaves, and seeds into natural carrier oils rather than using cheap mineral oil and synthetic perfume.",
        },
        {
          question: "Are there combo offers available?",
          answer:
            "Yes, message us on WhatsApp at +977 9709066929 for current 2-bottle and 3-bottle combo prices.",
        },
        {
          question: "Is Cash on Delivery available?",
          answer:
            "Yes, we offer Cash on Delivery across Nepal.",
        },
      ]}
      internalLinks={[
        { href: "/products", label: "Shop Yachu Hair Oil" },
        { href: "/reviews", label: "Customer Reviews" },
        { href: "/how-to-order", label: "How to Order" },
        { href: "/original-yachu-hair-oil", label: "How to Spot Original Yachu" },
      ]}
    />
  );
}
