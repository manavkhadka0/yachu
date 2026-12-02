import { pageMetadata } from "@/lib/seo";
import { Metadata } from "next";
import Contact from "@/components/contact/Contact";

export const metadata: Metadata = pageMetadata(
  "Contact Yachu Hair Oil: Phone, WhatsApp and Outlets",
  "Call or WhatsApp Yachu at 9709066929. Find our head office in Sankhamul, Kathmandu, and outlets across Nepal. Order or ask anything.",
  "/contact",
);

const ContactPage = () => {
  return <Contact />;
};

export default ContactPage;
