// Run after `next build --webpack`: node scripts/check-outlet-pages.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const outlets = JSON.parse(readFileSync("src/content/outlets.json", "utf8"));
const root = ".next/server/app";
const site = "https://www.yachunepal.com";
const sentences = new Map();
const navigation = readFileSync("src/constants/constant.ts", "utf8");
const sitemap = readFileSync(`${root}/sitemap.xml.body`, "utf8");
assert.equal(outlets.length, 13);
assert.equal(new Set(outlets.map(outlet => outlet.slug)).size, 13);

for (const outlet of outlets) {
  const prose = [outlet.intro, ...outlet.sections.map(section => section.text),
    ...outlet.faqs.flatMap(faq => [faq.question, faq.answer])];
  const words = prose.join(" ").trim().split(/\s+/).length;
  assert(words >= 350 && words <= 450, `${outlet.slug}: ${words} words`);
  assert.equal(outlet.faqs.length, 3);
  for (const paragraph of [outlet.intro, ...outlet.sections.map(s => s.text), ...outlet.faqs.map(f => f.answer)]) {
    for (const sentence of paragraph.split(/(?<=[.!?])\s+(?=[A-Z])/)) {
      if (sentence.split(/\s+/).length <= 4) continue;
      const previous = sentences.get(sentence);
      assert(!previous || previous === outlet.slug, `Repeated sentence in ${previous} and ${outlet.slug}: ${sentence}`);
      sentences.set(sentence, outlet.slug);
    }
  }
  const url = `${site}/buy-yachu-hair-oil/${outlet.slug}`;
  const html = readFileSync(`${root}/buy-yachu-hair-oil/${outlet.slug}.html`, "utf8");
  const title = `Yachu Hair Oil in ${outlet.label}: Outlet, Map and Price`;
  const description = `Buy original Yachu Hair Oil in ${outlet.label}. Outlet address, opening hours, map and phone. Rs. 2,500 a bottle, or order online for home delivery.`;
  assert(title.length < 60 && description.length < 160);
  assert(html.includes(`<title>${title}</title>`));
  assert(html.includes(`name="description" content="${description}"`));
  assert(html.includes(`rel="canonical" href="${url}"`));
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1);
  assert(html.includes("Search Google Maps"));
  assert(html.includes("Central Yachu support:"));
  assert(sitemap.includes(`<loc>${url}</loc>`));
  assert(navigation.includes(`slug: "${outlet.slug}"`));
  for (const other of outlets.filter(other => other.slug !== outlet.slug)) {
    assert(html.includes(`href="/buy-yachu-hair-oil/${other.slug}"`));
  }
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(match => { const data = JSON.parse(match[1]); return data["@graph"] || [data]; });
  const business = schemas.find(schema => schema["@type"] === "LocalBusiness");
  assert(business, `${outlet.slug}: LocalBusiness schema missing`);
  assert.equal(business.url, url);
  assert.equal(business.address.addressCountry, "NP");
  assert.equal(business.address.streetAddress, outlet.address || undefined);
  assert.equal(business.telephone, outlet.slug === "baneshwor" ? "+9779808731770" : undefined);
  assert(!("geo" in business), "No verified coordinates were supplied");
  assert(!("employee" in business), "No manager was confirmed");
  const hours = business.openingHoursSpecification[0];
  assert.equal(hours.opens, "10:00");
  assert.equal(hours.closes, "17:00");
  assert(!("dayOfWeek" in hours), "Opening days were not supplied");
  if (!outlet.nearby.length) assert(!("areaServed" in business));
  const faq = schemas.find(schema => schema["@type"] === "FAQPage");
  assert.deepEqual(faq.mainEntity.map(question => ({ question: question.name, answer: question.acceptedAnswer.text })), outlet.faqs);
  assert(schemas.some(schema => schema["@type"] === "BreadcrumbList"));
  assert.equal(outlet.application, outlet.slug !== "sankhamul");
  if (outlet.slug === "sankhamul") assert(html.includes("Not available at this outlet."));
  console.log(`${outlet.label}: ${words} words; metadata, links and schemas passed`);
}
console.log("All 13 outlet pages passed.");
