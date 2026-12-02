import { pageMetadata } from "@/lib/seo";
import { SeoLandingPage } from "@/components/seo/seo-landing-page";

export const metadata = pageMetadata(
  "Hair Fall Control Oil in Nepal: Yachu for Hair Fall",
  "Losing more hair than usual? How Yachu's 33-herb oil helps with hair fall, the routine to follow, how long it takes, and price in Nepal.",
  "/hair-oil-for-hairfall"
);

export default function HairFallPage() {
  return (
    <SeoLandingPage
      h1="Hair Fall Control Oil in Nepal"
      opening="If you are seeing more strands on your pillow or comb, Yachu's 33-herb tel helps nourish weak roots and reduce breakage-related kapal jharne. Most users notice less shedding within 3 to 6 weeks of consistent oiling."
      whatsappText="Hi, I want to order Yachu Hair Oil for hair fall"
      images={[
        {
          src: "/hairfall-bottle.png",
          alt: "Yachu Hair Fall Control Oil bottle",
          caption: "Yachu Hair Oil formulated with 33 Himalayan herbs",
        },
        {
          src: "/ingredients/1 (1).png",
          alt: "Bhringraj herb used in Yachu Hair Oil",
          caption: "Bhringraj and Amla nourish hair follicles",
        },
      ]}
      sections={[
        {
          heading: "Why Hair Fall Happens So Often in Nepal",
          paragraphs: [
            "Daily life in Nepal puts extra stress on your scalp: hard or chlorinated water, city dust, daily helmet friction, seasonal dryness, and post-fever or stress-related shedding.",
            "When the scalp becomes dry or inflamed, hair roots weaken and strands snap easily.",
          ],
        },
        {
          heading: "How Yachu's 33 Herbs Help & Exact Routine",
          paragraphs: [
            "Key herbs like Bhringraj, Amla, Brahmi, and Rosemary help improve scalp circulation and condition dry roots.",
          ],
          bullets: [
            "Apply 1–2 teaspoons of Yachu Hair Oil directly to your scalp.",
            "Massage gently with fingertips for 5–10 minutes.",
            "Leave it on for at least 2 hours or overnight, then wash with a mild shampoo.",
            "Repeat 2 to 3 times a week for 4–8 weeks.",
          ],
        },
        {
          heading: "When to See a Doctor",
          paragraphs: [
            "If you have sudden patchy hair loss, severe scalp pain, or shedding after a major illness, consult a dermatologist to rule out medical or nutritional causes.",
          ],
        },
      ]}
      faqs={[
        {
          question: "How long does Yachu take to reduce hair fall?",
          answer:
            "Many customers notice less hair on their comb within 3 to 6 weeks. Stronger, thicker-feeling growth takes 2 to 4 months of regular use.",
        },
        {
          question: "Should I oil my hair every day?",
          answer:
            "No, 2 to 3 times a week is enough. Daily oiling without washing can trap dust and sweat on the scalp.",
        },
        {
          question: "What is the price of Yachu Hair Oil in Nepal?",
          answer:
            "Yachu Hair Oil is Rs. 2,500 (and Sachet Oil 90 ml is Rs. 990). Delivery is Rs. 100 inside Kathmandu Valley and Rs. 150 outside.",
        },
        {
          question: "Can I use it if I have dandruff too?",
          answer:
            "Yes, just avoid leaving oil on for more than overnight and wash thoroughly with a gentle anti-dandruff shampoo.",
        },
      ]}
      internalLinks={[
        { href: "/products", label: "Shop Yachu Hair Oil" },
        { href: "/reviews", label: "Read Customer Reviews" },
        { href: "/how-to-order", label: "How to Order" },
        { href: "/blog/how-to-apply-yachu-hair-oil", label: "How to Apply Yachu Hair Oil" },
      ]}
    />
  );
}
