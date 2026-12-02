import { pageMetadata } from "@/lib/seo";
import { SeoLandingPage } from "@/components/seo/seo-landing-page";

export const metadata = pageMetadata(
  "Hair Oil for Dandruff in Nepal: Yachu Dandruff Routine",
  "Dandruff and itchy scalp? A simple Yachu oil and shampoo routine for dandruff, how often to use it, and what else helps.",
  "/hair-oil-for-dandruff"
);

export default function DandruffPage() {
  return (
    <SeoLandingPage
      h1="Hair Oil for Dandruff in Nepal"
      opening="Dealing with chaya (dandruff) and an itchy scalp? Yachu Hair Oil's herbal blend—including Neem, Tea Tree, and Bhringraj—helps soothe dryness and flakiness when paired with a clean wash routine."
      whatsappText="Hi, I want to order Yachu Hair Oil for dandruff"
      images={[
        {
          src: "/dandruff.png",
          alt: "Yachu Hair Oil for dandruff and itchy scalp",
          caption: "Herbal scalp care for dryness and flakes",
        },
        {
          src: "/yachu-hair-oil-bottle.png",
          alt: "Yachu Hair Oil bottle",
          caption: "Yachu Hair Oil with 33 Nepali herbs — Rs. 2,500",
        },
      ]}
      sections={[
        {
          heading: "Why Dandruff Gets Worse in Nepal",
          paragraphs: [
            "Dry winter air, monsoon humidity, sweat trapped under helmets, and hard water all trigger scalp irritation and chaya.",
            "Leaving heavy oil on a sweaty scalp for days can worsen fungal dandruff—so timing your wash matters.",
          ],
        },
        {
          heading: "The Right Yachu Routine for Dandruff",
          paragraphs: [
            "Use Yachu as a pre-wash scalp treatment rather than leaving it on for days:",
          ],
          bullets: [
            "Apply a light layer to your scalp 1 to 2 hours before washing.",
            "Massage gently—do not scratch flakes with your nails.",
            "Wash thoroughly with a mild or anti-dandruff shampoo.",
            "Repeat 2 times a week.",
          ],
        },
        {
          heading: "When to See a Dermatologist",
          paragraphs: [
            "If you have thick, bleeding, or painful scales, or dandruff that does not improve after 4 weeks of proper washing, see a dermatologist.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Does oiling make dandruff worse?",
          answer:
            "Leaving oil on for days can trap sweat and worsen fungal dandruff. Applying Yachu 1–2 hours before washing helps soothe dryness without buildup.",
        },
        {
          question: "How often should I wash my hair if I have dandruff?",
          answer:
            "Wash 2 to 3 times a week, especially after heavy sweating or helmet use.",
        },
        {
          question: "Can Yachu help with itchy scalp?",
          answer:
            "Many customers report less itching within 2 to 3 weeks when using Yachu as a pre-wash oil.",
        },
        {
          question: "What is the price and delivery charge?",
          answer:
            "Yachu Hair Oil is Rs. 2,500, Yachu Shampoo (300 ml) is Rs. 1,000, and Sachet Oil (90 ml) is Rs. 990. Delivery is Rs. 100 inside Kathmandu Valley and Rs. 150 outside.",
        },
      ]}
      internalLinks={[
        { href: "/products", label: "Shop Yachu Hair Oil" },
        { href: "/reviews", label: "Customer Reviews" },
        { href: "/how-to-order", label: "How to Order" },
        { href: "/blog/100-ways-to-take-care-of-your-hair-in-winter-the-ultimate-guide", label: "Winter Hair Care in Nepal" },
      ]}
    />
  );
}
