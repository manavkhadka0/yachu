import { Metadata } from "next";
import { PolicyPage } from "@/components/policy-page";

export const metadata: Metadata = {
  title: "Return Policy | Yachu Nepal",
  description:
    "Learn when Yachu orders are eligible for a return, how to submit a return request, and what to expect during review and replacement.",
  alternates: { canonical: "/return-policy" },
};

export default function Page() {
  return (
    <PolicyPage
      title="Return Policy"
      sections={[
        {
          title: "Eligibility for returns",
          text: "You can request a return if you receive a damaged, defective, incorrect, or incomplete item. Unless the product arrived damaged, it must be unused, unopened, and in its original packaging.",
        },
        {
          title: "How to request a return",
          text: "Contact our support team before sending any product back. Provide your order reference, phone number, a description of the issue, and clear photos of the item and packaging so we can review your request.",
        },
        {
          title: "Return approval and instructions",
          text: "After reviewing your request, our team will confirm whether your order qualifies for a return, share the return address and instructions, and inform you of any applicable return or delivery charges.",
        },
        {
          title: "Replacements and refunds",
          text: "Approved returns are handled with a replacement, exchange, or refund based on the issue and product availability. Processing begins once the returned item is received and inspected.",
        },
      ]}
    />
  );
}

