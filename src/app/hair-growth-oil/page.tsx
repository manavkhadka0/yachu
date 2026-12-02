import { pageMetadata } from "@/lib/seo";
import { SeoLandingPage } from "@/components/seo/seo-landing-page";

export const metadata = pageMetadata(
  "Hair Growth Oil in Nepal: Yachu 33-Herb Oil for Thin Hair",
  "Looking for a hair growth oil in Nepal? What Yachu can and can't do for thinning hair and bald patches, how to use it, and real timelines.",
  "/hair-growth-oil"
);

export default function HairGrowthPage() {
  return (
    <SeoLandingPage
      h1="Hair Growth Oil in Nepal"
      opening="Yachu Hair Oil is a 33-herb Nepali tel designed to support thicker, healthier-looking hair by nourishing dormant or stressed follicles. While it cannot regrow hair on completely smooth bald spots, many customers see baby hair and fuller volume within 2 to 4 months."
      whatsappText="Hi, I want to order Yachu Hair Oil for hair growth"
      images={[
        {
          src: "/yachu-hair-oil-bottle.png",
          alt: "Yachu 33-Herb Hair Growth Oil in Nepal",
          caption: "Yachu 33-Herb Hair Oil",
        },
        {
          src: "/ingredients/1 (3).png",
          alt: "Rosemary herb used in Yachu Hair Oil",
          caption: "Rosemary and Bhringraj support scalp circulation",
        },
      ]}
      sections={[
        {
          heading: "Why Hair Thins Over Time",
          paragraphs: [
            "Thinning hair in Nepal is often linked to hard water, poor scalp circulation, stress, tight hairstyles, and nutritional gaps.",
            "Keeping the scalp nourished and clean gives existing follicles the best environment to grow stronger strands.",
          ],
        },
        {
          heading: "How to Use Yachu for Best Growth Support",
          paragraphs: [
            "Warm a small amount of oil slightly between your palms and massage into thinning areas for 5–10 minutes, 2 to 3 times a week.",
            "Leave it on for at least 2 hours or overnight before washing with a mild shampoo.",
          ],
        },
        {
          heading: "Realistic Expectations & When to See a Doctor",
          paragraphs: [
            "Expect 3 to 6 weeks for reduced breakage and 2 to 4 months for visible baby hair. If you have sudden bald patches or genetic pattern baldness, a dermatologist can guide you on medical treatments.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Can Yachu Hair Oil regrow hair on bald patches?",
          answer:
            "It helps nourish thinning areas where follicles are still active. On completely smooth, long-standing bald patches, no oil alone can regrow hair—see a dermatologist for medical options.",
        },
        {
          question: "How long before I see new baby hair?",
          answer:
            "Most consistent users notice reduced shedding in 3–6 weeks and baby hair along the hairline in 2–4 months.",
        },
        {
          question: "What herbs in Yachu support hair growth?",
          answer:
            "Yachu blends 33 Nepali herbs including Bhringraj, Rosemary, Amla, Brahmi, and Neem to nourish the scalp.",
        },
        {
          question: "How do I order Yachu Hair Oil?",
          answer:
            "You can order directly on WhatsApp or by calling +977 9709066929. Cash on delivery is available across Nepal.",
        },
      ]}
      internalLinks={[
        { href: "/products", label: "Shop Yachu Hair Oil" },
        { href: "/reviews", label: "Customer Reviews" },
        { href: "/how-to-order", label: "How to Order" },
        { href: "/hair-oil-for-hairfall", label: "Hair Fall Control Oil" },
      ]}
    />
  );
}
