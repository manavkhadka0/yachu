import { pageMetadata } from "@/lib/seo";
import { SeoLandingPage } from "@/components/seo/seo-landing-page";

export const metadata = pageMetadata(
  "How to Order Yachu Hair Oil: Delivery, Payment, Charges",
  "Order Yachu Hair Oil on WhatsApp, phone or online. Delivery Rs. 100 inside the valley, Rs. 150 outside. Cash on delivery and payment options.",
  "/how-to-order"
);

export default function HowToOrderPage() {
  return (
    <SeoLandingPage
      h1="How to Order Yachu Hair Oil"
      opening="Ordering Yachu Hair Oil takes less than a minute: message us on WhatsApp at +977 9709066929, call us, or order online. Delivery is Rs. 100 inside Kathmandu Valley and Rs. 150 outside, with Cash on Delivery available."
      whatsappText="Hi, I would like to order Yachu Hair Oil"
      images={[
        {
          src: "/yachu-hair-oil-bottle.png",
          alt: "Yachu Hair Oil 100ml ready for delivery",
          caption: "Fast delivery across Nepal",
        },
        {
          src: "/hairfall-bottle.png",
          alt: "Yachu Hair Oil bottle",
          caption: "Cash on Delivery available",
        },
      ]}
      sections={[
        {
          heading: "3 Easy Ways to Order",
          paragraphs: [
            "Choose whichever method is easiest for you:",
          ],
          bullets: [
            "WhatsApp: Send your name, address, phone number, and quantity to +977 9709066929.",
            "Phone Call: Call +977 9709066929 to place your order directly.",
            "Online: Order through our website product page or visit a nearby Yachu outlet.",
          ],
        },
        {
          heading: "Delivery Charges & Timelines",
          paragraphs: [
            "Inside Kathmandu Valley: Rs. 100 delivery charge (usually 1–2 business days).",
            "Outside Kathmandu Valley: Rs. 150 delivery charge (usually 2–5 business days depending on district).",
            "Payment options: Cash on Delivery (COD), eSewa, Khalti, or bank transfer.",
          ],
        },
      ]}
      faqs={[
        {
          question: "How much is the delivery charge?",
          answer:
            "Delivery is Rs. 100 inside Kathmandu Valley and Rs. 150 outside the valley.",
        },
        {
          question: "Is Cash on Delivery available?",
          answer:
            "Yes, Cash on Delivery is available across Nepal.",
        },
        {
          question: "How long does delivery take?",
          answer:
            "Inside Kathmandu Valley it usually arrives in 1–2 days; outside the valley it takes 2–5 business days.",
        },
        {
          question: "Can I pick it up from an outlet instead?",
          answer:
            "Yes! Check our Locations page to find an outlet near you in Kathmandu, Lalitpur, Bhaktapur, Pokhara, Biratnagar, and more.",
        },
      ]}
      internalLinks={[
        { href: "/products", label: "Shop Yachu Hair Oil" },
        { href: "/locations", label: "Find Outlets Near You" },
        { href: "/reviews", label: "Customer Reviews" },
        { href: "/original-yachu-hair-oil", label: "How to Spot Original Yachu" },
      ]}
    />
  );
}
