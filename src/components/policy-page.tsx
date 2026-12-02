import Link from "next/link";
import { yachuEmail, yachuPhone } from "@/constants/constant";
export function PolicyPage({ title, sections }: { title: string; sections: { title: string; text: string }[] }) {
  return <article className="mx-auto max-w-3xl px-6 py-16">
    <h1 className="mb-8 text-4xl text-forest">{title}</h1>
    {sections.map(section => <section key={section.title} className="mb-8">
      <h2 className="mb-3 text-2xl text-forest">{section.title}</h2><p className="leading-8">{section.text}</p>
    </section>)}
    <h2 className="mb-3 text-2xl text-forest">Contact Yachu</h2>
    <p className="leading-8">Email <a className="underline" href={`mailto:${yachuEmail}`}>{yachuEmail}</a> or call <a className="underline" href={`tel:${yachuPhone.replace(/\s/g, "")}`}>{yachuPhone}</a>. You can also use our <Link className="underline" href="/contact">contact page</Link>.</p>
  </article>;
}
