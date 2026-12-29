import { pageMetadata, SITE_URL } from "@/lib/seo";
import { Metadata } from "next";
import HomePage from "./home-page";
import { LatestPosts } from "@/components/blog/latest-posts";
import { JsonLd } from "@/components/seo/json-ld";
import {
  yachuPhone,
  yachuEmail,
  yachuFacebook,
  yachuInstagram,
  yachuYoutube,
} from "@/constants/constant";
import { SEO_FAQS } from "@/constants/faqs";

export const revalidate = 3600;

export const metadata: Metadata = pageMetadata(
  "Yachu Hair Oil in Nepal | Rs 2500",
  "Made in Nepal with 33 natural ingredients for hair fall, dandruff & growth. Rs. 2,500 (3 for Rs. 6,600). Trusted by 50K+ customers with COD across Nepal.",
  "/",
);

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "Yachu Hair Oil",
              url: SITE_URL,
              logo: `${SITE_URL}/yachu-logo.svg`,
              telephone: yachuPhone,
              email: yachuEmail,
              sameAs: [yachuFacebook, yachuInstagram, yachuYoutube],
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              name: "Yachu Nepal",
              url: SITE_URL,
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "Product",
              "@id": `${SITE_URL}/#product`,
              name: "Yachu Hair Oil",
              description:
                "Hair oil made in Nepal with 33 natural ingredients, best for hair fall control, dandruff, and support new hair growth.",
              image: `${SITE_URL}/yachu-hair-oil-bottle.png`,
              brand: {
                "@type": "Brand",
                name: "Yachu Hair Oil",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                reviewCount: "500",
                bestRating: "5",
                worstRating: "1",
              },
              offers: {
                "@type": "AggregateOffer",
                url: SITE_URL,
                priceCurrency: "NPR",
                lowPrice: 2500,
                highPrice: 6600,
                offerCount: 3,
                availability: "https://schema.org/InStock",
                offers: [
                  {
                    "@type": "Offer",
                    name: "Yachu Hair Oil - 1 Bottle",
                    price: 2500,
                    priceCurrency: "NPR",
                    availability: "https://schema.org/InStock",
                    url: `${SITE_URL}/products/yachu-hair-oil`,
                  },
                  {
                    "@type": "Offer",
                    name: "Yachu Hair Oil - 2 Bottles",
                    price: 5000,
                    priceCurrency: "NPR",
                    availability: "https://schema.org/InStock",
                    url: `${SITE_URL}/products/yachu-hair-oil`,
                  },
                  {
                    "@type": "Offer",
                    name: "Yachu Hair Oil - 3 Bottles Bundle (Save Rs. 900)",
                    price: 6600,
                    priceCurrency: "NPR",
                    availability: "https://schema.org/InStock",
                    url: `${SITE_URL}/products/yachu-hair-oil`,
                  },
                ],
              },
            },
            {
              "@type": "LocalBusiness",
              "@id": `${SITE_URL}/#baneshwor-store`,
              name: "Yachu Hair Oil — Baneshwor Store",
              url: `${SITE_URL}/buy-yachu-hair-oil/baneshwor`,
              image: `${SITE_URL}/yachuoil.webp`,
              telephone: yachuPhone,
              priceRange: "Rs. 2,500 - Rs. 6,600",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Bijulibazar, Baneshwor",
                addressLocality: "Kathmandu",
                addressCountry: "NP",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  opens: "10:00",
                  closes: "17:00",
                },
              ],
              areaServed: {
                "@type": "Country",
                name: "Nepal",
              },
              hasMap:
                "https://www.google.com/maps/search/?api=1&query=Yachu+Hair+Oil+Bijulibazar+Baneshwor+Kathmandu",
            },
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}/#faq`,
              mainEntity: SEO_FAQS.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: answer,
                },
              })),
            },
          ],
        }}
      />
      <HomePage latestPosts={<LatestPosts />} />
    </>
  );
}
