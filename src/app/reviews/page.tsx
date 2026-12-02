import { pageMetadata } from "@/lib/seo";
import { SeoLandingPage } from "@/components/seo/seo-landing-page";

export const metadata = pageMetadata(
  "Yachu Hair Oil Reviews: Real Customers, Real Results",
  "Real reviews of Yachu Hair Oil from customers across Nepal and abroad, with before and after photos, how long they used it and what changed.",
  "/reviews"
);

export default function ReviewsPage() {
  return (
    <SeoLandingPage
      h1="Yachu Hair Oil Reviews: Real Customers, Real Results"
      opening="Most customers across Nepal notice reduced kapal jharne (hair fall) and a calmer scalp within 3 to 6 weeks of regular oiling, while thicker baby hair takes 2 to 4 months. Here is an honest look at what real users report—and where results vary."
      whatsappText="Hi, I read the Yachu Hair Oil reviews and want to order"
      images={[
        {
          src: "/yachu-hair-oil-bottle.png",
          alt: "Original Yachu Hair Oil bottle",
          caption: "Original Yachu Hair Oil — Rs. 2,500",
        },
        {
          src: "/hairfall-bottle.png",
          alt: "Yachu Hair Oil for hair fall control",
          caption: "33-herb Ayurvedic blend made in Nepal",
        },
      ]}
      sections={[
        {
          heading: "What Customers Notice First (Weeks 2–6)",
          paragraphs: [
            "People dealing with dry scalp, chaya (dandruff), and daily hair fall from Kathmandu's hard water, dust, or helmet use usually notice softer hair and less breakage on the comb first.",
            "Consistent scalp massage 2 to 3 times a week helps nourish hair roots without heavy chemical buildup.",
          ],
        },
        {
          heading: "Longer-Term Results (Months 2–4)",
          paragraphs: [
            "Customers who stick with a steady routine—oiling overnight or 2 hours before washing—often report baby hair along the hairline and fuller-feeling volume.",
            "Results depend on the cause of hair fall. Stress, post-fever shedding, or nutritional gaps take time and a balanced diet alongside oiling.",
          ],
        },
        {
          heading: "When Yachu Is Not Enough",
          paragraphs: [
            "No hair oil can regrow hair on completely smooth, long-standing bald patches or cure medical conditions like alopecia areata or thyroid-related hair loss. If you notice sudden, patchy, or severe hair loss, please consult a dermatologist.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Does Yachu Hair Oil really work for hair fall?",
          answer:
            "Many customers notice reduced hair fall within 3 to 6 weeks when they oil 2–3 times a week and wash with a mild shampoo. It helps strengthen roots and reduce breakage, though results vary by person.",
        },
        {
          question: "How long does one bottle last?",
          answer:
            "For most people oiling 2 to 3 times a week, one bottle lasts several weeks to a couple of months depending on hair length. We also offer a 90 ml Sachet Oil pack (Rs. 990) if you want to try it first.",
        },
        {
          question: "Are there any side effects?",
          answer:
            "Yachu Hair Oil is made from 33 Nepali herbs without harsh mineral oils. If you have a very sensitive scalp, do a small patch test behind your ear before full application.",
        },
        {
          question: "Can both men and women use it?",
          answer:
            "Yes, men and women of all hair types use Yachu Hair Oil for hair fall, dryness, and scalp care.",
        },
      ]}
      internalLinks={[
        { href: "/products", label: "Shop Yachu Hair Oil" },
        { href: "/how-to-order", label: "How to Order & Delivery Charges" },
        { href: "/hair-oil-for-hairfall", label: "Yachu for Hair Fall Control" },
        { href: "/blog/benefits-of-yachu-hairoil", label: "Benefits of Yachu Hair Oil" },
      ]}
    />
  );
}
