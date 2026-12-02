import { pageMetadata } from "@/lib/seo";
import { SeoLandingPage } from "@/components/seo/seo-landing-page";

export const metadata = pageMetadata(
  "Nepali Hair Oil Made From Himalayan Herbs: Yachu",
  "Yachu is a Nepali hair oil made from 33 herbs grown and sourced in Nepal. What's in it, how it's made and why it's different from imported oils.",
  "/nepali-hair-oil"
);

export default function NepaliHairOilPage() {
  return (
    <SeoLandingPage
      h1="Nepali Hair Oil Made From Himalayan Herbs"
      opening="Yachu is a Nepali hair oil crafted from 33 herbs grown and sourced across Nepal's hills and plains. Unlike imported mineral-oil blends, it is slow-infused for Nepali hair, water, and climate."
      whatsappText="Hi, I want to order Yachu Nepali Hair Oil"
      images={[
        {
          src: "/yachu-hair-oil-bottle.png",
          alt: "Yachu Nepali Hair Oil bottle",
          caption: "Made in Nepal with 33 Himalayan herbs",
        },
        {
          src: "/ingredients/1 (1).png",
          alt: "Himalayan herbs in Yachu Hair Oil",
          caption: "Traditional Ayurvedic herb infusion",
        },
      ]}
      sections={[
        {
          heading: "What Makes Nepali Hair Oil Different",
          paragraphs: [
            "Imported hair oils often rely on heavy mineral oil and artificial fragrance. Yachu uses traditional Nepali herbs like Bhringraj, Amla, Brahmi, Neem, and Jatamansi infused into natural oils.",
            "Formulated for local conditions—Kathmandu's hard water, dusty commutes, dry winters, and humid monsoons—it nourishes the scalp without synthetic buildup.",
          ],
        },
        {
          heading: "How to Use It",
          paragraphs: [
            "Massage 1–2 teaspoons into your scalp 2 to 3 times a week, leave for at least 2 hours or overnight, and wash with a mild shampoo.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Is Yachu Hair Oil made in Nepal?",
          answer:
            "Yes, Yachu Hair Oil is formulated and bottled in Nepal using 33 locally sourced Himalayan herbs.",
        },
        {
          question: "Does it contain mineral oil or parabens?",
          answer:
            "No, Yachu is free from harsh mineral oils and synthetic parabens.",
        },
        {
          question: "Where can I buy Yachu Hair Oil in Nepal?",
          answer:
            "You can order online via WhatsApp (+977 9709066929) or visit our outlets across Kathmandu, Lalitpur, Bhaktapur, Pokhara, and Biratnagar.",
        },
        {
          question: "How long does it take to see results?",
          answer:
            "Most customers notice softer hair and less breakage in 3–6 weeks, with fuller-feeling growth in 2–4 months.",
        },
      ]}
      internalLinks={[
        { href: "/products", label: "Shop Yachu Hair Oil" },
        { href: "/locations", label: "Find Outlets in Nepal" },
        { href: "/reviews", label: "Customer Reviews" },
        { href: "/how-to-order", label: "How to Order" },
      ]}
    />
  );
}
