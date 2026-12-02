import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { yachuPhone, yachuWhatsApp } from "@/constants/constant";

export const metadata = pageMetadata(
  "Yachu Hair Oil FAQ: Usage, Orders and Delivery",
  "Find answers about using Yachu Hair Oil, checking ingredients, ordering in Nepal, delivery charges and contacting the team about returns or overseas orders.",
  "/faq",
);
const questions = [
  { question: "Where can I see current Yachu prices?", answer: "The products page lists the current packs and prices in Nepalese rupees. A hair oil bottle is listed at Rs. 2,500 and the 90 ml oil sachet at Rs. 990. Check the product and order total before buying; offers can change." },
  { question: "How do I use Yachu Hair Oil?", answer: "The website's usage instructions say to apply twice a week, massage gently for 15 minutes, leave for 2–4 hours and wash with a mild shampoo. Follow the label supplied with your pack and ask the team if its instructions differ." },
  { question: "Where can I check the ingredients?", answer: "The homepage lists the 33 ingredients in English and Nepali. Check the label on your bottle for the product you are buying. If you need to confirm a particular ingredient or formulation detail, send a photo of the label to the Yachu team before ordering." },
  { question: "Can I order without visiting an outlet?", answer: "Yes. Choose a product online or contact Yachu on WhatsApp or by phone. Provide the product, quantity, recipient's name, phone number and delivery address. Cash on delivery is available for Nepal orders; confirm the final amount with the team." },
  { question: "What are the delivery charges in Nepal?", answer: "Published delivery charges are Rs. 100 inside Kathmandu Valley and Rs. 150 outside the valley. Ask the team for the expected delivery date for your address before ordering, especially when someone else will receive the parcel." },
  { question: "Can I order while living abroad?", answer: "Contact the team with your country and the delivery address. Nepal delivery charges do not cover international shipping. You can ask about a Nepal delivery to a family member, who must separately check any onward carrier and destination requirements." },
  { question: "How do I report a damaged or incorrect order?", answer: "Contact Yachu with the name and phone number used for the order, a description of the problem and photos of the parcel and product. The refund and order support page explains how to request help. Confirm eligibility and any return arrangements with support." },
];
export default function FaqPage() {
  return <article className="mx-auto max-w-4xl px-6 py-16">
    <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: questions.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }} />
    <p className="text-sm font-semibold text-forest">Yachu customer support</p>
    <h1 className="mt-3 text-4xl text-forest md:text-5xl">Yachu Hair Oil: frequently asked questions</h1>
    <p className="mt-5 leading-8">Start here for product instructions, prices and delivery information. For a question about your bottle or order, contact our team with the relevant details.</p>
    <div className="my-8 flex flex-wrap gap-4">
      <a className="rounded-full bg-forest px-6 py-3 text-white" href={`https://wa.me/${yachuWhatsApp.replace(/[^0-9]/g, "")}`}>Ask on WhatsApp</a>
      <a className="rounded-full border border-forest px-6 py-3" href={`tel:${yachuPhone.replace(/\s/g, "")}`}>Call {yachuPhone}</a>
    </div>
    <dl className="divide-y divide-border">{questions.map(({ question, answer }) => <div key={question} className="py-6"><dt className="text-xl font-semibold text-forest">{question}</dt><dd className="mt-3 leading-8 text-foreground/80">{answer}</dd></div>)}</dl>
    <nav aria-label="More help" className="mt-8 flex flex-wrap gap-5 border-t border-border pt-8">
      {[['/products', 'Products and prices'], ['/how-to-use', 'Usage guide'], ['/how-to-order', 'How to order'], ['/order-from-abroad', 'Ordering from abroad'], ['/refund-policy', 'Refund enquiries']].map(([href, label]) => <Link key={href} href={href} className="underline">{label}</Link>)}
    </nav>
  </article>;
}
