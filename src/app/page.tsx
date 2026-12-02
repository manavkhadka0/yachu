import { pageMetadata } from "@/lib/seo";
import { Metadata } from "next";
import HomePage from "./home-page";
import { LatestPosts } from "@/components/blog/latest-posts";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/seo";
import { yachuPhone, yachuEmail, yachuFacebook, yachuInstagram, yachuYoutube } from "@/constants/constant";
export const revalidate = 3600;
export const metadata: Metadata = pageMetadata(
  "Yachu Hair Oil Nepal: Price Rs. 2,500, 33 Herbs",
  "Yachu Hair Oil is made in Nepal from 33 herbs for hair fall, dandruff and thinning hair. Rs. 2,500 a bottle, 3 for Rs. 6,600. Home delivery all over Nepal.",
  "/",
);
export default function Page() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@graph": [
      { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Yachu Hair Oil", url: SITE_URL,
        logo: `${SITE_URL}/yachu-logo.svg`, telephone: yachuPhone, email: yachuEmail,
        sameAs: [yachuFacebook, yachuInstagram, yachuYoutube] },
      { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Yachu Nepal", url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` } }
    ] }} />
    <HomePage latestPosts={<LatestPosts />} />
  </>;
}
