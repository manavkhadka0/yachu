import Ingredients from "@/components/home/Ingredients";
import { pageMetadata } from "@/lib/seo";
import { SeoLandingPage } from "@/components/seo/seo-landing-page";

export const metadata = pageMetadata("Yachu Hair Oil Ingredients | English & Nepali", "Explore Yachu Hair Oil's listed ingredients in English and Nepali, what to check on your bottle, and where to ask about a specific product.", "/yachu-hair-oil-ingredients");

export default function IngredientsPage() {
  return <SeoLandingPage
    h1="Yachu Hair Oil Ingredients"
    opening="Explore the ingredients listed by Yachu in English and Nepali. For the exact formulation of the product you are buying, check its packaging and confirm any ingredient questions with our team."
    priceSummary="Have a question about an ingredient? Contact Yachu before choosing your oil."
    whatsappText="Hi, I would like to confirm the ingredients in a Yachu Hair Oil product."
    images={[]}
    sections={[
      { heading: "Check the Label for Your Product", paragraphs: ["Compare the product name and ingredient information on the bottle with the item you intend to order. If you need a complete label photo or details about a particular ingredient, contact us with the product name before purchase."] },
      { heading: "Choosing Between Yachu Products", paragraphs: ["An ingredient name alone does not explain how two finished products differ. Compare the product listing, bottle size, price and usage instructions, and ask our team to confirm formulation differences."] },
    ]}
    faqs={[
      { question: "Where can I find Yachu ingredients in Nepali?", answer: "The list above includes the English and Nepali names used on the Yachu website." },
      { question: "Does every Yachu product have the same formula?", answer: "This is a general ingredient reference. Check the label and contact Yachu for the exact formulation of a specific product." },
      { question: "Can I request a product label photo before ordering?", answer: "Contact Yachu with the product name and ask for its current ingredient and usage label details before placing your order." },
    ]}
    internalLinks={[
      { href: "/how-to-use", label: "How to Use Yachu Hair Oil" },
      { href: "/products", label: "Browse Products" },
    ]}
  >
    <Ingredients embedded />
  </SeoLandingPage>;
}
