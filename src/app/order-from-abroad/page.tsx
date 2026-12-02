import { pageMetadata } from "@/lib/seo";
import { SeoLandingPage } from "@/components/seo/seo-landing-page";

export const metadata = pageMetadata(
  "Order Yachu Hair Oil from Abroad: Nepal Delivery Guide",
  "Living outside Nepal? Ask Yachu about ordering for family in Nepal, local delivery charges and what to confirm before arranging to send a bottle abroad.",
  "/order-from-abroad",
);
export default function OrderFromAbroadPage() {
  return <SeoLandingPage
    h1="Ordering Yachu Hair Oil while living abroad"
    opening="You can contact Yachu from abroad to discuss an order for delivery in Nepal. For a delivery outside Nepal, ask the team to confirm availability and a quote before paying or making travel arrangements."
    priceSummary="Nepal delivery: Rs. 100 inside Kathmandu Valley; Rs. 150 outside. International delivery requires separate confirmation."
    whatsappText="Hi, I live abroad and would like to ask about ordering Yachu Hair Oil. My country and delivery address are:"
    reviews={[]}
    images={[
      { src: "/yachu-hair-oil-bottle.png", alt: "Yachu Hair Oil bottle for an order enquiry" },
      { src: "/hairfall-bottle.png", alt: "Yachu Hairfall Case bottle available in Nepal" },
    ]}
    sections={[
      { heading: "Ordering for family in Nepal", paragraphs: ["Start with the recipient's name, Nepal phone number and complete address, including a nearby landmark. Choose the product and quantity from the current catalog, then contact Yachu to confirm the order and delivery charge.", "Tell the recipient about the parcel before it arrives. If you choose cash on delivery, confirm who will pay and share the final total with them. Ask support about payment options if you want to pay from abroad; do not assume an overseas card or transfer will be accepted."] },
      { heading: "If a family member will send the bottle onward", paragraphs: ["A Nepal delivery and an international shipment are separate arrangements. Before placing an order, ask the onward carrier whether it accepts this product for the destination, what packaging and documents it needs, and what the full charge will be.", "If a traveller plans to carry the product, they should check their airline and destination rules themselves. Keep the original label and purchase record. Do not book onward transport based only on a domestic delivery estimate."] },
      { heading: "Confirm the destination before paying", paragraphs: ["Send Yachu your country, city, postcode, desired quantity and preferred delivery date. Ask whether direct delivery or a local seller is available, and request the total price, currency and expected dispatch arrangements.", "This page does not list confirmed sellers or promise delivery in the UAE, Qatar, Saudi Arabia, the UK, Australia, Japan or Malaysia. Country-specific options should be confirmed with support for your order. For India, the existing India announcement linked below explains the published availability information; ask the team for current details."] },
      { heading: "Keep the order details together", paragraphs: ["Save the order confirmation, payment record and support conversation. If a different person receives or forwards the parcel, give them the order details and ask them to check the product on arrival.", "For a missing, incorrect or damaged Nepal delivery, contact Yachu with your order details and photos where relevant. For onward transport, ask the carrier about its tracking and claims process before handing over the parcel."] },
    ]}
    faqs={[
      { question: "Do Nepal delivery charges cover overseas delivery?", answer: "No. The Rs. 100 and Rs. 150 charges apply to the published Nepal delivery areas. Ask separately about any international delivery option and its total cost." },
      { question: "Can someone in Nepal receive my order?", answer: "You can ask Yachu to deliver to a family member or another recipient in Nepal. Supply their contact details and address, and confirm payment arrangements with both the recipient and Yachu." },
      { question: "Is there a guaranteed overseas delivery time?", answer: "No international delivery time is confirmed on this page. Ask support about availability and timing for your destination before ordering." },
      { question: "Where can I check current products?", answer: "Use the products page for current packs and prices in Nepalese rupees. Confirm the price and delivery arrangements for your specific order with the team." },
    ]}
    internalLinks={[
      { href: "/products", label: "Products and prices" },
      { href: "/how-to-order", label: "Order in Nepal" },
      { href: "/shipping-policy", label: "Shipping information" },
      { href: "/reviews", label: "Customer experiences" },
      { href: "/blog/yachu-hair-oil-is-now-in-india-siliguri-darjeeling-and-sikkim", label: "Yachu in India" },
    ]}
  />;
}
